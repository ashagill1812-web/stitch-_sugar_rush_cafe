import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { requireAuth, signAuthToken } from '../middleware/auth.js';
import { HttpError } from '../middleware/errorHandler.js';
import { mapCustomerRow } from '../utils/mappers.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  phone: z.string().min(6).max(20).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function getCustomerOrderStats(customerId: string, customerName: string) {
  const row = db
    .prepare(
      `SELECT COUNT(*) AS count, COALESCE(SUM(total), 0) AS totalSpent
       FROM orders
       WHERE customer_id = ? OR LOWER(customer_name) = LOWER(?)`
    )
    .get(customerId, customerName) as { count: number; totalSpent: number };
  return {
    totalOrders: Number(row.count),
    totalSpent: Number(row.totalSpent),
  };
}

authRouter.post('/register', (req, res) => {
  const parsed = registerSchema.parse(req.body);
  const emailLower = parsed.email.trim().toLowerCase();

  const existing = db.prepare('SELECT id FROM customers WHERE LOWER(email) = ?').get(emailLower);
  if (existing) {
    throw new HttpError(409, 'An account with this email already exists');
  }

  const id = `cust-${Date.now()}`;
  const passwordHash = hashPassword(parsed.password);
  const phone = parsed.phone ?? '+91 98201 44512';

  db.prepare(`
    INSERT INTO customers (id, name, email, password_hash, phone, tier, addresses, role)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    parsed.name.trim(),
    emailLower,
    passwordHash,
    phone,
    'Sweet Club Member',
    JSON.stringify(['14 Rosewater Lane, Bandra West, Mumbai']),
    'customer'
  );

  const row = db.prepare('SELECT * FROM customers WHERE id = ?').get(id)!;
  const user = mapCustomerRow(row, { totalOrders: 0, totalSpent: 0 });
  const token = signAuthToken({ userId: user.id, email: user.email, role: 'customer' });

  res.status(201).json({ token, user });
});

authRouter.post('/login', (req, res) => {
  const parsed = loginSchema.parse(req.body);
  const emailLower = parsed.email.trim().toLowerCase();
  const row = db.prepare('SELECT * FROM customers WHERE LOWER(email) = ?').get(emailLower);

  if (!row || !verifyPassword(parsed.password, String(row.password_hash))) {
    throw new HttpError(401, 'Invalid email or password');
  }

  const stats = getCustomerOrderStats(String(row.id), String(row.name));
  const user = mapCustomerRow(row, stats);
  const token = signAuthToken({
    userId: user.id,
    email: user.email,
    role: user.role ?? 'customer',
  });

  res.json({ token, user });
});

authRouter.post('/demo', (_req, res) => {
  const row = db.prepare('SELECT * FROM customers WHERE id = ?').get('cust-1');
  if (!row) {
    throw new HttpError(404, 'Demo customer not seeded');
  }
  const stats = getCustomerOrderStats(String(row.id), String(row.name));
  const user = mapCustomerRow(row, stats);
  const token = signAuthToken({
    userId: user.id,
    email: user.email,
    role: user.role ?? 'customer',
  });
  res.json({ token, user });
});

authRouter.get('/me', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM customers WHERE id = ?').get(req.user!.userId);
  if (!row) {
    throw new HttpError(404, 'Customer account not found');
  }
  const stats = getCustomerOrderStats(String(row.id), String(row.name));
  res.json({ user: mapCustomerRow(row, stats) });
});
