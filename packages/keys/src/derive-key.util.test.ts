import { describe, expect, it } from 'vitest';
import { deriveSigningKey } from './derive-key.util.ts';

const master = 'm'.repeat(64);

describe('deriveSigningKey', () => {
  it('is stable for the same user and version', () => {
    expect(deriveSigningKey(master, 'user-1', 1)).toBe(deriveSigningKey(master, 'user-1', 1));
  });

  it('differs per user, per version and per master secret', () => {
    const key = deriveSigningKey(master, 'user-1', 1);
    expect(deriveSigningKey(master, 'user-2', 1)).not.toBe(key);
    expect(deriveSigningKey(master, 'user-1', 2)).not.toBe(key);
    expect(deriveSigningKey('n'.repeat(64), 'user-1', 1)).not.toBe(key);
  });

  it('is prefixed so it is recognisable when pasted into a config file', () => {
    expect(deriveSigningKey(master, 'user-1', 1)).toMatch(/^cbk_[\w-]{43}$/);
  });
});
