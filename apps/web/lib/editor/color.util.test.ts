import { describe, expect, it } from 'vitest';
import { gradientFromColor, solidFromFill, toPickerColor } from './color.util';

describe('toPickerColor', () => {
  it('expands short hex and drops alpha for the native colour picker', () => {
    expect(toPickerColor('#abc')).toBe('#aabbcc');
    expect(toPickerColor('#abcd')).toBe('#aabbcc');
    expect(toPickerColor('#112233ff')).toBe('#112233');
    expect(toPickerColor('#112233')).toBe('#112233');
  });
});

describe('fill conversion', () => {
  it('keeps the first colour when switching between solid and gradient', () => {
    const gradient = gradientFromColor({ type: 'solid', color: '#ff0000' });
    expect(gradient.stops[0]?.color).toBe('#ff0000');
    expect(solidFromFill(gradient)).toEqual({ type: 'solid', color: '#ff0000' });
  });
});
