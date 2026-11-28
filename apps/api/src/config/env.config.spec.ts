import { validateEnv } from './env.config.js';

describe('validateEnv', () => {
  it('applies defaults when variables are absent', () => {
    expect(validateEnv({})).toEqual({ NODE_ENV: 'development', PORT: 3001 });
  });

  it('coerces PORT from a string', () => {
    expect(validateEnv({ PORT: '4000' }).PORT).toBe(4000);
  });

  it('refuses to boot with an invalid PORT', () => {
    expect(() => validateEnv({ PORT: 'abc' })).toThrow(/PORT/);
  });
});
