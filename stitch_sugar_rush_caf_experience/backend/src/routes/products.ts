import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { HttpError } from '../middleware/errorHandler.js';
import { mapProductRow } from '../utils/mappers.js';

export const productsRouter = Router();

const DEFAULT_PRODUCT_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrACS4a08okxTuIvJhWR7pLyCGg6MgOWXIbyGwEx0-jc4aB0YXeHMTZXFRu9ryNfxpwQc6fUoLhj30bDB18Iecc9yx4RxpuMSDvkv2rJn01kqNz6RugKnfYmPTePWniUO5c7tmY3AK67TrDT_-5raJ0j9boyiF3O88sX89JehNPdy68dloKoUzJaS0KRuQT879L-4NrU66QoCeQ23PbCAmYivyMKP_Y5e3nUlUf0KHFJLaco2g';

const productSchema = z.object({
  name: z.string().min(2).max(120),
  category: z.enum([
    'Cakes',
    'Cupcakes',
    'Waffles',
    'Pancakes',
    'Donuts',
    'Ice Cream',
    'Milkshakes',
    'Coffee & Beverages',
    'Pastries',
  ]),
  price: z.number().int().min(10).max(50000),
  originalPrice: z.number().int().min(10).max(50000).optional().nullable(),
  shortDescription: z.string().min(4).max(280).optional(),
  fullDescription: z.string().min(4).max(1000).optional(),
  image: z.string().url().optional(),
  alt: z.string().optional(),
  badge: z.string().max(40).optional().nullable(),
  badgeVariant: z.enum(['primary', 'peach', 'tertiary']).optional().nullable(),
  isVeg: z.boolean().optional(),
  isEggless: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  isChefSpecial: z.boolean().optional(),
  ingredients: z.string().optional(),
  allergens: z.string().optional(),
  portionOptions: z
    .array(z.object({ label: z.string(), price: z.number().int().min(10) }))
    .optional(),
  addons: z
    .array(z.object({ id: z.string(), label: z.string(), price: z.number().int().min(0) }))
    .optional(),
});

productsRouter.get('/', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';
  const sort = typeof req.query.sort === 'string' ? req.query.sort : 'popular';
  const bestSellerOnly = req.query.bestSeller === 'true';

  const clauses: string[] = [];
  const params: (string | number)[] = [];

  if (category && category !== 'All') {
    clauses.push('category = ?');
    params.push(category);
  }
  if (bestSellerOnly) {
    clauses.push('is_best_seller = 1');
  }
  if (search) {
    clauses.push(
      '(LOWER(name) LIKE ? OR LOWER(short_description) LIKE ? OR LOWER(category) LIKE ?)'
    );
    const pattern = `%${search}%`;
    params.push(pattern, pattern, pattern);
  }

  let orderBy = 'is_best_seller DESC, rating DESC';
  if (sort === 'price-low') orderBy = 'price ASC';
  if (sort === 'price-high') orderBy = 'price DESC';
  if (sort === 'rating') orderBy = 'rating DESC, review_count DESC';

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM products ${whereSql} ORDER BY ${orderBy}`)
    .all(...params);

  res.json(rows.map(mapProductRow));
});

productsRouter.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!row) {
    throw new HttpError(404, 'Dessert item not found');
  }
  res.json(mapProductRow(row));
});

productsRouter.post('/', (req, res) => {
  const parsed = productSchema.parse(req.body);
  const id = `${parsed.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}-${Date.now()}`;

  const shortDesc =
    parsed.shortDescription ?? 'Freshly prepared small-batch dessert from our kitchen.';
  const fullDesc =
    parsed.fullDescription ??
    'Handcrafted daily in small batches with pure butter and organic berries.';
  const portions = parsed.portionOptions ?? [
    { label: 'Standard Serving', price: parsed.price },
  ];
  const addons = parsed.addons ?? [
    { id: 'berry-compote', label: 'Extra Berry Compote', price: 60 },
  ];

  db.prepare(`
    INSERT INTO products (
      id, name, category, price, original_price, rating, review_count,
      short_description, full_description, image, alt, badge, badge_variant,
      is_veg, is_eggless, is_best_seller, is_chef_special,
      ingredients, allergens, portion_options, addons
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    parsed.name,
    parsed.category,
    parsed.price,
    parsed.originalPrice ?? null,
    4.9,
    1,
    shortDesc,
    fullDesc,
    parsed.image ?? DEFAULT_PRODUCT_IMAGE,
    parsed.alt ?? parsed.name,
    parsed.badge ?? 'New',
    parsed.badgeVariant ?? 'primary',
    parsed.isVeg === false ? 0 : 1,
    parsed.isEggless === false ? 0 : 1,
    parsed.isBestSeller ? 1 : 0,
    parsed.isChefSpecial ? 1 : 0,
    parsed.ingredients ?? 'Pastry flour, cultured butter, Madagascar vanilla, organic fruit.',
    parsed.allergens ?? 'Contains dairy and wheat gluten.',
    JSON.stringify(portions),
    JSON.stringify(addons)
  );

  const created = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  res.status(201).json(mapProductRow(created!));
});

productsRouter.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) {
    throw new HttpError(404, 'Dessert item not found');
  }
  const parsed = productSchema.partial().parse(req.body);
  const current = mapProductRow(existing);

  const updated = {
    name: parsed.name ?? current.name,
    category: parsed.category ?? current.category,
    price: parsed.price ?? current.price,
    originalPrice:
      parsed.originalPrice !== undefined ? parsed.originalPrice : current.originalPrice ?? null,
    shortDescription: parsed.shortDescription ?? current.shortDescription,
    fullDescription: parsed.fullDescription ?? current.fullDescription,
    image: parsed.image ?? current.image,
    alt: parsed.alt ?? current.alt,
    badge: parsed.badge !== undefined ? parsed.badge : current.badge ?? null,
    badgeVariant:
      parsed.badgeVariant !== undefined ? parsed.badgeVariant : current.badgeVariant ?? null,
    isVeg: parsed.isVeg ?? current.isVeg,
    isEggless: parsed.isEggless ?? current.isEggless ?? true,
    isBestSeller: parsed.isBestSeller ?? current.isBestSeller ?? false,
    isChefSpecial: parsed.isChefSpecial ?? current.isChefSpecial ?? false,
    ingredients: parsed.ingredients ?? current.ingredients,
    allergens: parsed.allergens ?? current.allergens,
    portionOptions: parsed.portionOptions ?? current.portionOptions,
    addons: parsed.addons ?? current.addons,
  };

  db.prepare(`
    UPDATE products SET
      name = ?, category = ?, price = ?, original_price = ?,
      short_description = ?, full_description = ?, image = ?, alt = ?,
      badge = ?, badge_variant = ?, is_veg = ?, is_eggless = ?,
      is_best_seller = ?, is_chef_special = ?, ingredients = ?, allergens = ?,
      portion_options = ?, addons = ?
    WHERE id = ?
  `).run(
    updated.name,
    updated.category,
    updated.price,
    updated.originalPrice,
    updated.shortDescription,
    updated.fullDescription,
    updated.image,
    updated.alt,
    updated.badge,
    updated.badgeVariant,
    updated.isVeg ? 1 : 0,
    updated.isEggless ? 1 : 0,
    updated.isBestSeller ? 1 : 0,
    updated.isChefSpecial ? 1 : 0,
    updated.ingredients,
    updated.allergens,
    JSON.stringify(updated.portionOptions),
    JSON.stringify(updated.addons),
    req.params.id
  );

  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  res.json(mapProductRow(row!));
});

productsRouter.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  if (Number(result.changes) === 0) {
    throw new HttpError(404, 'Dessert item not found');
  }
  res.status(204).send();
});
