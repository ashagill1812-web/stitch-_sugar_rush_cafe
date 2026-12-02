import { Router } from 'express';
import { db } from '../db/database.js';
import { mapGalleryRow } from '../utils/mappers.js';

export const galleryRouter = Router();

galleryRouter.get('/', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const rows =
    category && category !== 'all'
      ? db.prepare('SELECT * FROM gallery_items WHERE category = ?').all(category)
      : db.prepare('SELECT * FROM gallery_items').all();

  res.json(rows.map(mapGalleryRow));
});
