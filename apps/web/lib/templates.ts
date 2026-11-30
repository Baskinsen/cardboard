import 'server-only';
import { templates, type Template } from '@cardboard/db/schema';
import { and, desc, eq, sql } from 'drizzle-orm';
import { TEMPLATE_LIST_LIMIT } from '@/constants/template.constants';
import { getDb } from '@/lib/db';
import type { TemplateSummary, TemplateValues } from '@/types/template.types';

export async function listTemplates(userId: string): Promise<TemplateSummary[]> {
  return getDb()
    .select({
      id: templates.id,
      name: templates.name,
      updatedAt: templates.updatedAt,
      scene: templates.scene,
    })
    .from(templates)
    .where(eq(templates.userId, userId))
    .orderBy(desc(templates.updatedAt))
    .limit(TEMPLATE_LIST_LIMIT);
}

export async function findTemplate(userId: string, id: string): Promise<Template | undefined> {
  const [row] = await getDb()
    .select()
    .from(templates)
    .where(and(eq(templates.id, id), eq(templates.userId, userId)))
    .limit(1);
  return row;
}

export async function insertTemplate(userId: string, values: TemplateValues): Promise<string> {
  const id = crypto.randomUUID();
  await getDb().insert(templates).values({ id, userId, name: values.name, scene: values.scene });
  return id;
}

export async function updateTemplate(
  userId: string,
  id: string,
  values: TemplateValues,
): Promise<boolean> {
  const rows = await getDb()
    .update(templates)
    .set({ name: values.name, scene: values.scene, version: sql`${templates.version} + 1` })
    .where(and(eq(templates.id, id), eq(templates.userId, userId)))
    .returning({ id: templates.id });
  return rows.length > 0;
}

export async function deleteTemplate(userId: string, id: string): Promise<boolean> {
  const rows = await getDb()
    .delete(templates)
    .where(and(eq(templates.id, id), eq(templates.userId, userId)))
    .returning({ id: templates.id });
  return rows.length > 0;
}
