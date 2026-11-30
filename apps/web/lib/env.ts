import 'server-only';
import { z } from 'zod';

const serverEnvSchema = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.url(),
  GITHUB_CLIENT_ID: z.string().min(1),
  GITHUB_CLIENT_SECRET: z.string().min(1),
  RENDER_SIGNING_SECRET: z.string().min(32),
  CARDBOARD_API_URL: z.url(),
  R2_ACCOUNT_ID: z.string().min(1),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
  R2_UPLOADS_BUCKET: z.string().min(1),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let env: ServerEnv | null = null;

export function getEnv(): ServerEnv {
  if (env) return env;
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(`Invalid environment configuration:\n${z.prettifyError(parsed.error)}`);
  }
  env = parsed.data;
  return env;
}
