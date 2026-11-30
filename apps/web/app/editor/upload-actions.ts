'use server';

import { buildCardUrl } from 'cardboard-url';
import { headers } from 'next/headers';
import { z } from 'zod';
import { MAX_UPLOAD_BYTES, UPLOAD_CONTENT_TYPES } from '@/constants/upload.constants';
import { auth } from '@/lib/auth';
import { env } from '@/lib/env';
import { userSigningKey } from '@/lib/signing-keys';
import { createUploadUrl } from '@/lib/storage';
import { findTemplate } from '@/lib/templates';
import { insertUpload } from '@/lib/uploads';
import type { ShareLinkResult } from '@/types/share.types';
import type { CreateUploadResult } from '@/types/upload.types';

const uploadRequestSchema = z.object({
  contentType: z.enum(UPLOAD_CONTENT_TYPES, 'Use a PNG, JPEG, WebP or GIF image'),
  size: z
    .number()
    .int()
    .positive()
    .max(MAX_UPLOAD_BYTES, `Images must be ${MAX_UPLOAD_BYTES / 1024 / 1024} MB or smaller`),
});

const cardLinkSchema = z.object({
  templateId: z.string().min(1),
  fields: z.record(z.string(), z.string().max(500)),
});

export async function createImageUpload(input: unknown): Promise<CreateUploadResult> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { ok: false, error: 'Sign in to upload images.' };

  const parsed = uploadRequestSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid image' };

  const upload = await insertUpload(session.user.id, parsed.data);
  const uploadUrl = await createUploadUrl(upload.key, parsed.data);
  return { ok: true, uploadId: upload.id, uploadUrl };
}

export async function createCardLink(input: unknown): Promise<ShareLinkResult> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { ok: false, error: 'Sign in to get a link.' };

  const parsed = cardLinkSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Could not build the link.' };

  const template = await findTemplate(session.user.id, parsed.data.templateId);
  if (!template) return { ok: false, error: 'Save the card first.' };

  return {
    ok: true,
    baseUrl: env.NEXT_PUBLIC_API_URL,
    templateId: template.id,
    url: buildCardUrl({
      baseUrl: env.NEXT_PUBLIC_API_URL,
      templateId: template.id,
      secret: await userSigningKey(session.user.id),
      fields: parsed.data.fields,
    }),
  };
}
