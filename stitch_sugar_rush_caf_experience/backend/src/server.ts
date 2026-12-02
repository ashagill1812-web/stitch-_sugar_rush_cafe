import { createApp } from './app.js';
import { env } from './config/env.js';
import { seedIfEmpty } from './db/seed.js';

seedIfEmpty();

const app = createApp();

app.listen(env.port, () => {
  console.log(`Sugar Rush Café API running at http://localhost:${env.port}`);
});
