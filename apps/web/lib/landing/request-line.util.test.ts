import { describe, expect, it } from 'vitest';
import { requestLine } from './request-line.util';

describe('requestLine', () => {
  it('shows the path and fields with a shortened signature', () => {
    expect(requestLine('https://api.test/api/card/demo?title=Hi%20there&s=abcdefghijklmnop')).toBe(
      'GET /api/card/demo?title=Hi%20there&s=abcdef…',
    );
  });

  it('falls back for something that is not a URL', () => {
    expect(requestLine('nope')).toBe('GET /api/card/…');
  });
});
