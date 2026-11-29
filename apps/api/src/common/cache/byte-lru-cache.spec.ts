import { ByteLruCache } from './byte-lru-cache.js';

const bytes = (size: number) => Buffer.alloc(size);

describe('ByteLruCache', () => {
  it('evicts the least recently used entries once over the byte limit', () => {
    const cache = new ByteLruCache(10);
    cache.set('a', bytes(4));
    cache.set('b', bytes(4));
    cache.get('a');
    cache.set('c', bytes(4));

    expect(cache.get('a')).toBeDefined();
    expect(cache.get('b')).toBeUndefined();
    expect(cache.get('c')).toBeDefined();
    expect(cache.size).toBe(8);
  });

  it('ignores a single value larger than the whole cache', () => {
    const cache = new ByteLruCache(10);
    cache.set('big', bytes(11));
    expect(cache.get('big')).toBeUndefined();
    expect(cache.size).toBe(0);
  });
});
