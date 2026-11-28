import { fileURLToPath } from 'node:url';
import { fontFaceName } from './face-name.util.ts';
import { FONT_FILES, type FontFile } from './manifest.ts';

const filesDir = new URL('../files/', import.meta.url);

export interface FontFileOnDisk extends FontFile {
  readonly path: string;
  readonly faceName: string;
}

export function fontFilesOnDisk(): FontFileOnDisk[] {
  return FONT_FILES.map((font) => ({
    ...font,
    path: fileURLToPath(new URL(font.file, filesDir)),
    faceName: fontFaceName(font.family, font.weight),
  }));
}
