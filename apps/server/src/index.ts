import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { health } from './routes/health';

const app = new Hono();

// Open to every origin while there is no login. Restrict it when auth is added.
app.use('*', cors());
app.route('/api/health', health);

export default {
  port: Number(process.env.PORT ?? 3001),
  hostname: '0.0.0.0',
  fetch: app.fetch,
};
