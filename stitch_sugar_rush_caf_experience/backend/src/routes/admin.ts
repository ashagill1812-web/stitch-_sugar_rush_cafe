import { Router } from 'express';
import { db } from '../db/database.js';

export const adminRouter = Router();

adminRouter.get('/dashboard', (_req, res) => {
  const orderStats = db
    .prepare('SELECT COUNT(*) AS count, COALESCE(SUM(total), 0) AS revenue FROM orders')
    .get() as { count: number; revenue: number };
  const reservationStats = db
    .prepare('SELECT COUNT(*) AS count FROM reservations')
    .get() as { count: number };
  const customerStats = db
    .prepare('SELECT COUNT(*) AS count FROM customers')
    .get() as { count: number };

  res.json({
    kpis: {
      totalOrders: 1477 + Number(orderStats.count),
      totalRevenue: 478492 + Number(orderStats.revenue),
      activeReservations: 22 + Number(reservationStats.count),
      happyCustomers: 3937 + Number(customerStats.count),
    },
    weeklySales: [
      { day: 'Mon', amount: 42400 },
      { day: 'Tue', amount: 48900 },
      { day: 'Wed', amount: 58200 },
      { day: 'Thu', amount: 51600 },
      { day: 'Fri', amount: 76400 },
      { day: 'Sat', amount: 112800 },
      { day: 'Sun', amount: 92600 },
    ],
  });
});
