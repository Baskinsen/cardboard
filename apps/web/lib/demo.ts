import 'server-only';
import { templates, users } from '@cardboard/db/schema';
import { buildCardUrl } from 'cardboard-url';
import {
  DEMO_STARTER_ID,
  DEMO_TEMPLATE_ID,
  DEMO_USER_EMAIL,
  DEMO_USER_ID,
} from '@/constants/demo.constants';
import { getDb } from '@/lib/db';
import { getEnv } from '@/lib/env';
import { userSigningKey } from '@/lib/signing-keys';
import { findStarter } from '@/lib/starters';
import type { DemoFields } from '@/types/demo.types';

let ready: Promise<void> | null = null;

function ensureDemoTemplate(): Promise<void> {
  ready ??= (async () => {
    const starter = findStarter(DEMO_STARTER_ID);
    if (!starter) throw new Error(`Demo starter ${DEMO_STARTER_ID} is missing`);
    const db = getDb();
    await db
      .insert(users)
      .values({
        id: DEMO_USER_ID,
        name: 'Cardboard demo',
        email: DEMO_USER_EMAIL,
        emailVerified: true,
      })
      .onConflictDoNothing();
    await db
      .insert(templates)
      .values({ id: DEMO_TEMPLATE_ID, userId: DEMO_USER_ID, name: 'Demo', scene: starter.scene })
      .onConflictDoNothing();
  })().catch((error: unknown) => {
    ready = null;
    throw error;
  });
  return ready;
}

export async function demoCardUrl(fields: DemoFields): Promise<string> {
  await ensureDemoTemplate();
  return buildCardUrl({
    baseUrl: getEnv().CARDBOARD_API_URL,
    templateId: DEMO_TEMPLATE_ID,
    secret: await userSigningKey(DEMO_USER_ID),
    fields: Object.fromEntries(Object.entries(fields).filter(([, value]) => value.trim() !== '')),
  });
}
