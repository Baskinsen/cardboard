import type { Fill, LinearGradientFill, SolidFill } from '@cardboard/scene/types';

export function toPickerColor(hex: string): string {
  const digits = hex.slice(1);
  if (digits.length === 3 || digits.length === 4) {
    return `#${[...digits.slice(0, 3)].map((digit) => digit + digit).join('')}`;
  }
  return `#${digits.slice(0, 6)}`;
}

export function solidFromFill(fill: Fill): SolidFill {
  return fill.type === 'solid' ? fill : { type: 'solid', color: fill.stops[0]?.color ?? '#000000' };
}

export function gradientFromColor(fill: Fill): LinearGradientFill {
  if (fill.type === 'linear-gradient') return fill;
  return {
    type: 'linear-gradient',
    angle: 135,
    stops: [
      { offset: 0, color: fill.color },
      { offset: 1, color: '#000000' },
    ],
  };
}
