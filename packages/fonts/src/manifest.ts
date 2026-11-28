export const FONT_FAMILIES = [
  'Inter',
  'Space Grotesk',
  'JetBrains Mono',
  'Playfair Display',
] as const;

export const FONT_WEIGHTS = [400, 700] as const;

export type FontFamily = (typeof FONT_FAMILIES)[number];

export type FontWeight = (typeof FONT_WEIGHTS)[number];

export interface FontFile {
  readonly family: FontFamily;
  readonly weight: FontWeight;
  readonly file: string;
}

export const FONT_FILES: readonly FontFile[] = [
  { family: 'Inter', weight: 400, file: 'Inter-Regular.ttf' },
  { family: 'Inter', weight: 700, file: 'Inter-Bold.ttf' },
  { family: 'Space Grotesk', weight: 400, file: 'SpaceGrotesk-Regular.ttf' },
  { family: 'Space Grotesk', weight: 700, file: 'SpaceGrotesk-Bold.ttf' },
  { family: 'JetBrains Mono', weight: 400, file: 'JetBrainsMono-Regular.ttf' },
  { family: 'JetBrains Mono', weight: 700, file: 'JetBrainsMono-Bold.ttf' },
  { family: 'Playfair Display', weight: 400, file: 'PlayfairDisplay-Regular.ttf' },
  { family: 'Playfair Display', weight: 700, file: 'PlayfairDisplay-Bold.ttf' },
];
