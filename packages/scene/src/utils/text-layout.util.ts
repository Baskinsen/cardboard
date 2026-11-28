import { ELLIPSIS } from '../constants.ts';
import type { MeasureText, TextFitStyle, TextLayout } from '../types.ts';

export function wrapText(
  text: string,
  maxWidth: number,
  measure: (text: string) => number,
): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (measure(candidate) <= maxWidth) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      if (measure(word) <= maxWidth) {
        line = word;
        continue;
      }
      const pieces = breakWord(word, maxWidth, measure);
      lines.push(...pieces.slice(0, -1));
      line = pieces.at(-1) ?? '';
    }
    lines.push(line);
  }
  return lines;
}

export function truncateWithEllipsis(
  line: string,
  maxWidth: number,
  measure: (text: string) => number,
): string {
  let kept = line.trimEnd();
  while (kept.length > 0 && measure(kept + ELLIPSIS) > maxWidth) {
    kept = kept.slice(0, -1).trimEnd();
  }
  return kept + ELLIPSIS;
}

export function layoutText(
  text: string,
  box: { readonly width: number; readonly height: number },
  style: TextFitStyle,
  measure: MeasureText,
): TextLayout {
  for (let size = style.fontSize; size >= style.minFontSize; size -= 1) {
    const lines = wrapText(text, box.width, (value) => measure(value, size));
    const lineHeight = size * style.lineHeight;
    if (lines.length <= style.maxLines && lines.length * lineHeight <= box.height) {
      return { fontSize: size, lineHeight, lines, truncated: false };
    }
  }

  const size = style.minFontSize;
  const lineHeight = size * style.lineHeight;
  const measureAt = (value: string) => measure(value, size);
  const lines = wrapText(text, box.width, measureAt);
  const capacity = Math.max(1, Math.min(style.maxLines, Math.floor(box.height / lineHeight)));
  const kept = lines.slice(0, capacity);
  const lastIndex = kept.length - 1;
  kept[lastIndex] = truncateWithEllipsis(kept[lastIndex] ?? '', box.width, measureAt);
  return { fontSize: size, lineHeight, lines: kept, truncated: true };
}

function breakWord(word: string, maxWidth: number, measure: (text: string) => number): string[] {
  const pieces: string[] = [];
  let piece = '';
  for (const char of word) {
    if (piece && measure(piece + char) > maxWidth) {
      pieces.push(piece);
      piece = char;
    } else {
      piece += char;
    }
  }
  pieces.push(piece);
  return pieces;
}
