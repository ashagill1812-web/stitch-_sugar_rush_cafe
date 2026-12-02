import { Router } from 'express';
import { db } from '../db/database.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  const row = db.prepare('SELECT COUNT(*) AS productCount FROM products').get() as {
    productCount: number;
  };
  res.json({
    status: 'ok',
    service: 'sugar-rush-cafe-api',
    products: row.productCount,
    timestamp: new Date().toISOString(),
  });
});
