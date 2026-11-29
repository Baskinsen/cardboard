import { fileURLToPath } from 'node:url';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';

const url = process.env['DATABASE_URL'];
if (!url) throw new Error('DATABASE_URL is not set');

const client = postgres(url, { max: 1, connect_timeout: 10, onnotice: () => {} });
try {
  await migrate(drizzle(client), {
    migrationsFolder: fileURLToPath(new URL('../migrations', import.meta.url)),
  });
  console.info('Migrations applied');
} finally {
  await client.end({ timeout: 5 });
}
