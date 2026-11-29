'use server';

import { migrateScene } from '@cardboard/scene/migrate';
import { sceneSchema } from '@cardboard/scene/schema';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { z } from 'zod';
import { TEMPLATE_NAME_MAX_LENGTH } from '@/constants/template.constants';
import { auth } from '@/lib/auth';
import { insertTemplate, updateTemplate } from '@/lib/templates';
import type { SaveTemplateResult } from '@/types/template.types';

const saveTemplateInputSchema = z.object({
  templateId: z.string().min(1).nullable(),
  name: z.string().trim().min(1, 'Give the card a name').max(TEMPLATE_NAME_MAX_LENGTH),
  scene: z.unknown().transform(migrateScene).pipe(sceneSchema),
});

export async function saveTemplate(input: unknown): Promise<SaveTemplateResult> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { ok: false, error: 'Sign in to save your card.' };

  const parsed = saveTemplateInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: z.prettifyError(parsed.error) };

  const { templateId, name, scene } = parsed.data;
  const userId = session.user.id;
  if (templateId === null) {
    const id = await insertTemplate(userId, { name, scene });
    revalidatePath('/');
    return { ok: true, templateId: id };
  }

  const updated = await updateTemplate(userId, templateId, { name, scene });
  if (!updated) return { ok: false, error: 'This card no longer exists.' };
  revalidatePath('/');
  return { ok: true, templateId };
}
