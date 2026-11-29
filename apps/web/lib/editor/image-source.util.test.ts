import { describe, expect, it } from 'vitest';
import { browserImageUrl } from './image-source.util';

describe('browserImageUrl', () => {
  it('maps uploaded images to the app route and leaves links alone', () => {
    expect(browserImageUrl('upload:abc-123')).toBe('/uploads/abc-123');
    expect(browserImageUrl('https://example.com/a.png')).toBe('https://example.com/a.png');
  });
});
