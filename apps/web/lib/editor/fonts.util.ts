import { fontFaceName } from '@cardboard/fonts/face-name';
import { FONT_FILES } from '@cardboard/fonts/manifest';

let loading: Promise<void> | null = null;

export function loadEditorFonts(): Promise<void> {
  loading ??= Promise.all(
    FONT_FILES.map(async (font) => {
      const face = new FontFace(fontFaceName(font.family, font.weight), `url(/fonts/${font.file})`);
      document.fonts.add(await face.load());
    }),
  ).then(() => undefined);
  return loading;
}
