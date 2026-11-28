import { describe, expect, it } from 'vitest';
import { fontString } from './font.util.ts';

describe('fontString', () => {
  it('names one face per family and weight so no environment has to match weights', () => {
    expect(fontString('Inter', 700, 48)).toBe('48px "Cardboard Inter 700"');
    expect(fontString('Playfair Display', 400, 32.5)).toBe(
      '32.5px "Cardboard Playfair Display 400"',
    );
  });
});
