import { fontFaceName } from '@cardboard/fonts/face-name';
import type { FontFamily, FontWeight } from '@cardboard/fonts/manifest';

export function fontString(family: FontFamily, weight: FontWeight, size: number): string {
  return `${size}px "${fontFaceName(family, weight)}"`;
}
