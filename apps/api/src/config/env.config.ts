import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT: z.coerce.number().int().positive().default(3001),
  DATABASE_URL: z.url(),
  RENDER_SIGNING_SECRET: z.string().min(32),
  R2_ACCOUNT_ID: z.string().min(1),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
  R2_UPLOADS_BUCKET: z.string().min(1),
  R2_RENDERS_BUCKET: z.string().min(1),
  RENDER_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(120),
  RENDER_MEMORY_CACHE_MB: z.coerce.number().int().min(0).default(64),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).default(0),
});

export function validateEnv(
  raw: Record<string, unknown>,
): z.infer<typeof envSchema> {
  const result = envSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Invalid environment configuration:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}
