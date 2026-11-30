'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import { DEMO_FIELD_MAX_LENGTH, DEMO_RATE_LIMIT } from '@/constants/demo.constants';
import { demoCardUrl } from '@/lib/demo';
import { createRateLimiter } from '@/lib/rate-limit.util';
import type { DemoLinkResult } from '@/types/demo.types';

const demoInputSchema = z.object({
  title: z.string().max(DEMO_FIELD_MAX_LENGTH),
  author: z.string().max(DEMO_FIELD_MAX_LENGTH),
  date: z.string().max(DEMO_FIELD_MAX_LENGTH),
});

const limiter = createRateLimiter(DEMO_RATE_LIMIT.limit, DEMO_RATE_LIMIT.windowMs);

export async function createDemoLink(input: unknown): Promise<DemoLinkResult> {
  const requestHeaders = await headers();
  const ip = requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!limiter.allow(ip)) return { ok: false, error: 'Slow down a little, then try again.' };

  const parsed = demoInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Keep each field under 80 characters.' };

  return { ok: true, url: await demoCardUrl(parsed.data) };
}
