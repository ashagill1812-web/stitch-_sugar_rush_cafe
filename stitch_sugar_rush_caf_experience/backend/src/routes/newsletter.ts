import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';

export const newsletterRouter = Router();

const subscribeSchema = z.object({
  email: z.string().email(),
});

newsletterRouter.post('/', (req, res) => {
  const parsed = subscribeSchema.parse(req.body);
  const emailLower = parsed.email.trim().toLowerCase();

  db.prepare(
    'INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)'
  ).run(emailLower);

  res.status(201).json({
    subscribed: true,
    email: emailLower,
    message: 'Welcome to the Sweet Club! Check your inbox for your 15% off treat.',
  });
});
