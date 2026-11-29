import { listFields } from '@cardboard/scene/fields';
import { describe, expect, it } from 'vitest';
import { findStarter, listStarters } from './starters';

describe('starter templates', () => {
  it('ships four valid starters with unique ids', () => {
    const starters = listStarters();
    expect(starters.map((starter) => starter.id)).toEqual([
      'docs-page',
      'quote',
      'blog-post',
      'product-launch',
    ]);
  });

  it('gives every starter at least one field that changes per card', () => {
    for (const starter of listStarters()) {
      expect(listFields(starter.scene).length, starter.id).toBeGreaterThan(0);
    }
  });

  it('finds a starter by id and returns undefined for unknown ids', () => {
    expect(findStarter('quote')?.name).toBe('Quote');
    expect(findStarter('nope')).toBeUndefined();
  });
});
