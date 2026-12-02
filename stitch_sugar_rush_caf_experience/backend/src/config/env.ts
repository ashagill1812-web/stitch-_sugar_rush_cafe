import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'sugar-rush-cafe-dev-secret-change-in-production',
  dbPath: path.resolve(process.cwd(), process.env.DB_PATH || './data/sugar_rush.db'),
};
