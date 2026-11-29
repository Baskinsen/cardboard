import { describe, expect, it } from 'vitest';
import { sampleFieldValues } from './field-values.util';

describe('sampleFieldValues', () => {
  it('drops empty samples so the layer falls back to its typed text', () => {
    expect(sampleFieldValues({ title: 'Hello', author: '' })).toEqual({ title: 'Hello' });
  });
});
