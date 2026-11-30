import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fontFaceName } from '../src/face-name.util.ts';
import { FONT_FILES } from '../src/manifest.ts';

const filesDir = new URL('../files/', import.meta.url);
const distDir = new URL('../dist/', import.meta.url);

const fonts = await Promise.all(
  FONT_FILES.map(async (font) => ({
    family: font.family,
    weight: font.weight,
    faceName: fontFaceName(font.family, font.weight),
    data: (await readFile(new URL(font.file, filesDir))).toString('base64'),
  })),
);

const source = `import { Buffer } from 'node:buffer';

const FONTS = ${JSON.stringify(fonts)};

export function embeddedFonts() {
  return FONTS.map((font) => ({ ...font, data: Buffer.from(font.data, 'base64') }));
}
`;

const types = `import type { FontFamily, FontWeight } from './manifest.js';

export interface EmbeddedFont {
  readonly family: FontFamily;
  readonly weight: FontWeight;
  readonly faceName: string;
  readonly data: Buffer;
}

export declare function embeddedFonts(): EmbeddedFont[];
`;

await mkdir(distDir, { recursive: true });
await writeFile(new URL('embedded.js', distDir), source);
await writeFile(new URL('embedded.d.ts', distDir), types);
