import type { FontFamily, FontWeight } from './manifest.ts';

export function fontFaceName(family: FontFamily, weight: FontWeight): string {
  return `Cardboard ${family} ${weight}`;
}
