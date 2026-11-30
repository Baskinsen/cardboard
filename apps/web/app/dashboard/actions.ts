'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { auth } from '@/lib/auth';
import { rotateUserSigningKey, userSigningKey } from '@/lib/signing-keys';
import { findStarter } from '@/lib/starters';
import { deleteTemplate, insertTemplate } from '@/lib/templates';
import type { SigningKeyResult } from '@/types/signing-key.types';

const idSchema = z.string().min(1).max(100);

async function requireUserId(): Promise<string | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

export async function revealSigningKey(): Promise<SigningKeyResult> {
  const userId = await requireUserId();
  if (!userId) return { ok: false, error: 'Sign in first.' };
  return { ok: true, key: await userSigningKey(userId) };
}

export async function regenerateSigningKey(): Promise<SigningKeyResult> {
  const userId = await requireUserId();
  if (!userId) return { ok: false, error: 'Sign in first.' };
  return { ok: true, key: await rotateUserSigningKey(userId) };
}

export async function startFromTemplate(starterId: unknown): Promise<void> {
  const parsed = idSchema.safeParse(starterId);
  const starter = parsed.success ? findStarter(parsed.data) : undefined;
  if (!starter) redirect('/templates');

  const userId = await requireUserId();
  if (!userId) redirect(`/editor?starter=${encodeURIComponent(starter.id)}`);

  const id = await insertTemplate(userId, { name: starter.name, scene: starter.scene });
  revalidatePath('/dashboard');
  redirect(`/editor/${id}`);
}

export async function removeTemplate(templateId: unknown): Promise<void> {
  const parsed = idSchema.safeParse(templateId);
  const userId = await requireUserId();
  if (!parsed.success || !userId) return;
  await deleteTemplate(userId, parsed.data);
  revalidatePath('/dashboard');
}
