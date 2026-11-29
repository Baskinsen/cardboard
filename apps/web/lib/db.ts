import 'server-only';
import { createDb } from '@cardboard/db/client';
import { env } from '@/lib/env';

let db: ReturnType<typeof createDb> | null = null;

export function getDb(): ReturnType<typeof createDb> {
  db ??= createDb(env.DATABASE_URL);
  return db;
}
