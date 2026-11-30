import 'server-only';
import { deriveSigningKey, FIRST_SIGNING_KEY_VERSION } from '@cardboard/keys/derive';
import { signingKeys } from '@cardboard/db/schema';
import { eq, sql } from 'drizzle-orm';
import { getDb } from '@/lib/db';
import { getEnv } from '@/lib/env';

async function currentVersion(userId: string): Promise<number> {
  const [row] = await getDb()
    .select({ version: signingKeys.version })
    .from(signingKeys)
    .where(eq(signingKeys.userId, userId))
    .limit(1);
  return row?.version ?? FIRST_SIGNING_KEY_VERSION;
}

export async function userSigningKey(userId: string): Promise<string> {
  return deriveSigningKey(getEnv().RENDER_SIGNING_SECRET, userId, await currentVersion(userId));
}

export async function rotateUserSigningKey(userId: string): Promise<string> {
  const [row] = await getDb()
    .insert(signingKeys)
    .values({ userId, version: FIRST_SIGNING_KEY_VERSION + 1 })
    .onConflictDoUpdate({
      target: signingKeys.userId,
      set: { version: sql`${signingKeys.version} + 1`, rotatedAt: sql`now()` },
    })
    .returning({ version: signingKeys.version });
  return deriveSigningKey(
    getEnv().RENDER_SIGNING_SECRET,
    userId,
    row?.version ?? FIRST_SIGNING_KEY_VERSION + 1,
  );
}
