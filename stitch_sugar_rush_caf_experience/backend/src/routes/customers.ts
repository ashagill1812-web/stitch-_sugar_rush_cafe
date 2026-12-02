import { Router } from 'express';
import { db } from '../db/database.js';
import { mapCustomerRow } from '../utils/mappers.js';

export const customersRouter = Router();

customersRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM customers ORDER BY created_at ASC').all();
  const customers = rows.map((row) => {
    const stats = db
      .prepare(
        `SELECT COUNT(*) AS count, COALESCE(SUM(total), 0) AS totalSpent
         FROM orders
         WHERE customer_id = ? OR LOWER(customer_name) = LOWER(?)`
      )
      .get(String(row.id), String(row.name)) as { count: number; totalSpent: number };

    return mapCustomerRow(row, {
      totalOrders: Number(stats.count),
      totalSpent: Number(stats.totalSpent),
    });
  });

  res.json(customers);
});
