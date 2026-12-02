import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { adminRouter } from './routes/admin.js';
import { authRouter } from './routes/auth.js';
import { customersRouter } from './routes/customers.js';
import { galleryRouter } from './routes/gallery.js';
import { healthRouter } from './routes/health.js';
import { newsletterRouter } from './routes/newsletter.js';
import { ordersRouter } from './routes/orders.js';
import { productsRouter } from './routes/products.js';
import { reservationsRouter } from './routes/reservations.js';
import { wishlistRouter } from './routes/wishlist.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigin.split(',').map((s) => s.trim()),
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(morgan('dev'));

  app.use('/api/health', healthRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/reservations', reservationsRouter);
  app.use('/api/wishlist', wishlistRouter);
  app.use('/api/customers', customersRouter);
  app.use('/api/gallery', galleryRouter);
  app.use('/api/newsletter', newsletterRouter);
  app.use('/api/admin', adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
