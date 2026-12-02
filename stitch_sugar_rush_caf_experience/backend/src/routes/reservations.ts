import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { HttpError } from '../middleware/errorHandler.js';
import { mapReservationRow } from '../utils/mappers.js';

export const reservationsRouter = Router();

const createReservationSchema = z.object({
  customerName: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(6).max(25),
  guests: z.string().min(1).max(60),
  date: z.string().min(1).max(40),
  timeSlot: z.string().min(1).max(60),
  specialRequests: z.string().max(400).optional(),
});

const statusSchema = z.object({
  status: z.enum(['Confirmed', 'Pending', 'Completed']),
});

reservationsRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM reservations ORDER BY rowid DESC').all();
  res.json(rows.map(mapReservationRow));
});

reservationsRouter.post('/', (req, res) => {
  const parsed = createReservationSchema.parse(req.body);

  const countRow = db
    .prepare('SELECT COUNT(*) AS count FROM reservations')
    .get() as { count: number };
  const id = `#RES-${885 + Number(countRow.count)}`;

  db.prepare(`
    INSERT INTO reservations (
      id, customer_name, email, phone, guests, date, time_slot, special_requests, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    parsed.customerName.trim(),
    parsed.email.trim(),
    parsed.phone.trim(),
    parsed.guests.trim(),
    parsed.date.trim(),
    parsed.timeSlot.trim(),
    parsed.specialRequests?.trim() || 'Standard Booth',
    'Confirmed'
  );

  const created = db.prepare('SELECT * FROM reservations WHERE id = ?').get(id)!;
  res.status(201).json(mapReservationRow(created));
});

reservationsRouter.patch('/:id/status', (req, res) => {
  const parsed = statusSchema.parse(req.body);
  const resId = decodeURIComponent(req.params.id);

  const result = db
    .prepare('UPDATE reservations SET status = ? WHERE id = ?')
    .run(parsed.status, resId);
  if (Number(result.changes) === 0) {
    throw new HttpError(404, 'Reservation not found');
  }

  const updated = db.prepare('SELECT * FROM reservations WHERE id = ?').get(resId)!;
  res.json(mapReservationRow(updated));
});
