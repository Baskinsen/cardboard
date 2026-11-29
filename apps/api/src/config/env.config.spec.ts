import { validateEnv } from './env.config.js';

const required = {
  DATABASE_URL: 'postgres://u:p@localhost:5432/db',
  RENDER_SIGNING_SECRET: 'x'.repeat(32),
  R2_ACCOUNT_ID: 'account',
  R2_ACCESS_KEY_ID: 'key',
  R2_SECRET_ACCESS_KEY: 'secret',
  R2_UPLOADS_BUCKET: 'uploads',
  R2_RENDERS_BUCKET: 'renders',
};

describe('validateEnv', () => {
  it('applies defaults when optional variables are absent', () => {
    expect(validateEnv(required)).toMatchObject({
      NODE_ENV: 'development',
      PORT: 3001,
      RENDER_RATE_LIMIT_PER_MINUTE: 120,
      RENDER_MEMORY_CACHE_MB: 64,
      TRUST_PROXY_HOPS: 0,
    });
  });

  it('coerces PORT from a string', () => {
    expect(validateEnv({ ...required, PORT: '4000' }).PORT).toBe(4000);
  });

  it('refuses to boot with an invalid PORT', () => {
    expect(() => validateEnv({ ...required, PORT: 'abc' })).toThrow(/PORT/);
  });

  it('refuses a signing secret shorter than 32 characters', () => {
    expect(() =>
      validateEnv({ ...required, RENDER_SIGNING_SECRET: 'short' }),
    ).toThrow(/RENDER_SIGNING_SECRET/);
  });
});
