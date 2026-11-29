import { pickFieldValues, renderCacheKey } from './cache-key.util.js';

describe('renderCacheKey', () => {
  it('is the same for the same fields in any order', () => {
    expect(renderCacheKey('t', 1, { a: '1', b: '2' })).toBe(
      renderCacheKey('t', 1, { b: '2', a: '1' }),
    );
  });

  it('changes with the template version or a field value', () => {
    const key = renderCacheKey('t', 1, { title: 'Hi' });
    expect(renderCacheKey('t', 2, { title: 'Hi' })).not.toBe(key);
    expect(renderCacheKey('t', 1, { title: 'Hey' })).not.toBe(key);
  });

  it('groups renders under the template id', () => {
    expect(renderCacheKey('abc', 1, {})).toMatch(
      /^renders\/abc\/[0-9a-f]{64}\.png$/,
    );
  });
});

describe('pickFieldValues', () => {
  it('keeps only the fields the template uses', () => {
    expect(
      pickFieldValues({ title: 'Hi', utm_source: 'x' }, new Set(['title'])),
    ).toEqual({ title: 'Hi' });
  });
});
