import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { optionalAuth } from '../middleware/auth.js';
import { HttpError } from '../middleware/errorHandler.js';
import { mapOrderRow } from '../utils/mappers.js';

export const ordersRouter = Router();

const createOrderSchema = z.object({
  customerName: z.string().min(2).max(120),
  phone: z.string().min(6).max(25),
  deliveryAddress: z.string().min(5).max(300),
  paymentMethod: z.enum(['upi', 'card', 'cod']).default('upi'),
  couponCode: z.string().max(32).optional().nullable(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        subtitle: z.string().optional(),
        price: z.number().int().min(1),
        quantity: z.number().int().min(1).max(50),
      })
    )
    .min(1),
});

const statusSchema = z.object({
  status: z.enum(['Baking', 'Out for Delivery', 'Delivered']),
});

const couponSchema = z.object({
  code: z.string().min(1),
  subtotal: z.number().int().min(0),
});

function calculatePricing(subtotal: number, couponCode?: string | null) {
  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const taxAmount = Math.round(subtotal * 0.05);
  const normalizedCode = couponCode?.trim().toUpperCase() || null;
  const discountAmount = normalizedCode === 'SWEET20' ? Math.round(subtotal * 0.2) : 0;
  const total = Math.max(0, subtotal + deliveryCharge + taxAmount - discountAmount);
  return {
    subtotal,
    deliveryCharge,
    taxAmount,
    discountAmount,
    couponCode: discountAmount > 0 ? 'SWEET20' : null,
    total,
  };
}

ordersRouter.get('/', (req, res) => {
  const customerId = typeof req.query.customerId === 'string' ? req.query.customerId : undefined;
  const customerName =
    typeof req.query.customerName === 'string' ? req.query.customerName : undefined;

  let rows;
  if (customerId) {
    rows = db
      .prepare('SELECT * FROM orders WHERE customer_id = ? ORDER BY rowid DESC')
      .all(customerId);
  } else if (customerName) {
    rows = db
      .prepare('SELECT * FROM orders WHERE LOWER(customer_name) = LOWER(?) ORDER BY rowid DESC')
      .all(customerName);
  } else {
    rows = db.prepare('SELECT * FROM orders ORDER BY rowid DESC').all();
  }

  res.json(rows.map(mapOrderRow));
});

ordersRouter.post('/validate-coupon', (req, res) => {
  const parsed = couponSchema.parse(req.body);
  const normalized = parsed.code.trim().toUpperCase();
  if (normalized !== 'SWEET20') {
    res.status(400).json({ valid: false, error: 'Invalid code. Try SWEET20 for 20% off!' });
    return;
  }
  const discountAmount = Math.round(parsed.subtotal * 0.2);
  res.json({
    valid: true,
    code: 'SWEET20',
    discountPercent: 20,
    discountAmount,
  });
});

ordersRouter.post('/', optionalAuth, (req, res) => {
  const parsed = createOrderSchema.parse(req.body);

  const subtotal = parsed.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const pricing = calculatePricing(subtotal, parsed.couponCode);

  const countRow = db.prepare('SELECT COUNT(*) AS count FROM orders').get() as { count: number };
  const orderId = `#SRC-${1049 + Number(countRow.count)}`;

  const itemsSummary = parsed.items
    .map((item) => `${item.name}${item.quantity > 1 ? ` ×${item.quantity}` : ''}`)
    .join(', ');

  const displayDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  db.prepare(`
    INSERT INTO orders (
      id, customer_id, customer_name, phone, delivery_address,
      items_json, items_summary, subtotal, delivery_charge, tax_amount,
      discount_amount, coupon_code, total, payment_method, status, display_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    orderId,
    req.user?.userId ?? null,
    parsed.customerName.trim(),
    parsed.phone.trim(),
    parsed.deliveryAddress.trim(),
    JSON.stringify(parsed.items),
    itemsSummary,
    pricing.subtotal,
    pricing.deliveryCharge,
    pricing.taxAmount,
    pricing.discountAmount,
    pricing.couponCode,
    pricing.total,
    parsed.paymentMethod,
    'Baking',
    displayDate
  );

  const created = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId)!;
  res.status(201).json(mapOrderRow(created));
});

ordersRouter.patch('/:id/status', (req, res) => {
  const parsed = statusSchema.parse(req.body);
  const orderId = decodeURIComponent(req.params.id);

  const result = db
    .prepare('UPDATE orders SET status = ? WHERE id = ?')
    .run(parsed.status, orderId);

  if (Number(result.changes) === 0) {
    throw new HttpError(404, 'Order not found');
  }

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId)!;
  res.json(mapOrderRow(updated));
});
