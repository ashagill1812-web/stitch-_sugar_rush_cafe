import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { optionalAuth } from '../middleware/auth.js';
import { HttpError } from '../middleware/errorHandler.js';

export const wishlistRouter = Router();

const toggleSchema = z.object({
  productId: z.string().min(1),
});

function resolveCustomerId(userId?: string): string {
  return userId ?? 'cust-1';
}

function fetchWishlistIds(customerId: string): string[] {
  const rows = db
    .prepare('SELECT product_id FROM wishlists WHERE customer_id = ? ORDER BY created_at DESC')
    .all(customerId) as { product_id: string }[];
  return rows.map((r) => r.product_id);
}

wishlistRouter.get('/', optionalAuth, (req, res) => {
  const customerId = resolveCustomerId(req.user?.userId);
  res.json({ productIds: fetchWishlistIds(customerId) });
});

wishlistRouter.post('/toggle', optionalAuth, (req, res) => {
  const parsed = toggleSchema.parse(req.body);
  const customerId = resolveCustomerId(req.user?.userId);

  const productExists = db
    .prepare('SELECT id FROM products WHERE id = ?')
    .get(parsed.productId);
  if (!productExists) {
    throw new HttpError(404, 'Dessert item not found');
  }

  const existing = db
    .prepare('SELECT 1 FROM wishlists WHERE customer_id = ? AND product_id = ?')
    .get(customerId, parsed.productId);

  if (existing) {
    db.prepare('DELETE FROM wishlists WHERE customer_id = ? AND product_id = ?').run(
      customerId,
      parsed.productId
    );
  } else {
    db.prepare('INSERT INTO wishlists (customer_id, product_id) VALUES (?, ?)').run(
      customerId,
      parsed.productId
    );
  }

  res.json({ productIds: fetchWishlistIds(customerId) });
});
