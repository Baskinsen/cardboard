import 'server-only';
import { uploads } from '@cardboard/db/schema';
import { and, eq } from 'drizzle-orm';
import { getDb } from '@/lib/db';
import type { UploadRequest } from '@/types/upload.types';

export async function insertUpload(
  userId: string,
  request: UploadRequest,
): Promise<{ id: string; key: string }> {
  const id = crypto.randomUUID();
  const key = `users/${userId}/${id}`;
  await getDb()
    .insert(uploads)
    .values({ id, userId, key, contentType: request.contentType, size: request.size });
  return { id, key };
}

export async function findUploadKey(userId: string, id: string): Promise<string | null> {
  const [row] = await getDb()
    .select({ key: uploads.key })
    .from(uploads)
    .where(and(eq(uploads.id, id), eq(uploads.userId, userId)))
    .limit(1);
  return row?.key ?? null;
}
