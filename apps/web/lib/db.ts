import 'server-only';
import { createDb } from '@cardboard/db/client';
import { getEnv } from '@/lib/env';

let db: ReturnType<typeof createDb> | null = null;

export function getDb(): ReturnType<typeof createDb> {
  db ??= createDb(getEnv().DATABASE_URL);
  return db;
}
