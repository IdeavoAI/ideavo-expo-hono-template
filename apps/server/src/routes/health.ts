import type { Health } from '@app/shared';
import { Hono } from 'hono';

export const health = new Hono().get('/', (c) =>
  c.json({ status: 'ok' } satisfies Health)
);
