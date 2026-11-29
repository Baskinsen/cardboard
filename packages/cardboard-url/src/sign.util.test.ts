import { describe, expect, it } from 'vitest';
import {
  buildCardUrl,
  cardSignature,
  MissingSigningKeyError,
  verifyCardSignature,
} from './sign.util.ts';

const secret = 'test-secret-that-is-long-enough-for-hmac';

describe('cardSignature', () => {
  it('ignores field order', () => {
    expect(cardSignature(secret, 'abc', { title: 'Hi', author: 'Ada' })).toBe(
      cardSignature(secret, 'abc', { author: 'Ada', title: 'Hi' }),
    );
  });

  it('changes when the template, a field or the secret changes', () => {
    const base = cardSignature(secret, 'abc', { title: 'Hi' });
    expect(cardSignature(secret, 'abd', { title: 'Hi' })).not.toBe(base);
    expect(cardSignature(secret, 'abc', { title: 'Hi!' })).not.toBe(base);
    expect(cardSignature(`${secret}x`, 'abc', { title: 'Hi' })).not.toBe(base);
  });
});

describe('verifyCardSignature', () => {
  it('accepts its own signature and rejects tampered or malformed ones', () => {
    const signature = cardSignature(secret, 'abc', { title: 'Hi' });
    expect(verifyCardSignature(secret, 'abc', { title: 'Hi' }, signature)).toBe(true);
    expect(verifyCardSignature(secret, 'abc', { title: 'Hacked' }, signature)).toBe(false);
    expect(verifyCardSignature(secret, 'abc', { title: 'Hi' }, 'short')).toBe(false);
  });
});

describe('buildCardUrl', () => {
  it('puts sorted, encoded fields before the signature', () => {
    const url = new URL(
      buildCardUrl({
        baseUrl: 'https://api.example.com/',
        templateId: 'abc',
        secret,
        fields: { title: 'Hello world & more', author: 'Ada' },
      }),
    );
    expect(url.pathname).toBe('/api/card/abc');
    expect([...url.searchParams.keys()]).toEqual(['author', 'title', 's']);
    expect(url.searchParams.get('title')).toBe('Hello world & more');

    const fields = Object.fromEntries([...url.searchParams].filter(([key]) => key !== 's'));
    expect(verifyCardSignature(secret, 'abc', fields, url.searchParams.get('s') ?? '')).toBe(true);
  });

  it('works with no fields', () => {
    const url = new URL(
      buildCardUrl({ baseUrl: 'https://api.example.com', templateId: 'abc', secret }),
    );
    expect(url.search).toMatch(/^\?s=[\w-]+$/);
  });

  it('explains a missing signing key instead of signing with an empty one', () => {
    expect(() =>
      buildCardUrl({ baseUrl: 'https://api.example.com', templateId: 'abc', secret: undefined }),
    ).toThrow(MissingSigningKeyError);
    expect(() =>
      buildCardUrl({ baseUrl: 'https://api.example.com', templateId: 'abc', secret: '' }),
    ).toThrow(/CARDBOARD_SIGNING_KEY/);
  });
});
