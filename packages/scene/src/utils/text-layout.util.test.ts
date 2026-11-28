import { describe, expect, it } from 'vitest';
import { layoutText, truncateWithEllipsis, wrapText } from './text-layout.util.ts';

const monospace = (text: string, fontSize: number) => text.length * fontSize * 0.5;
const at10 = (text: string) => monospace(text, 10);

describe('wrapText', () => {
  it('keeps text that fits on one line', () => {
    expect(wrapText('hello world', 100, at10)).toEqual(['hello world']);
  });

  it('breaks at word boundaries when a line is full', () => {
    expect(wrapText('one two three four', 50, at10)).toEqual(['one two', 'three four']);
  });

  it('packs as many words as fit per line', () => {
    expect(wrapText('aa bb cc dd', 20, at10)).toEqual(['aa', 'bb', 'cc', 'dd']);
    expect(wrapText('aa bb cc dd', 30, at10)).toEqual(['aa bb', 'cc dd']);
    expect(wrapText('aa bb cc dd', 40, at10)).toEqual(['aa bb cc', 'dd']);
  });

  it('breaks a single word longer than the line by characters', () => {
    expect(wrapText('abcdefghij', 25, at10)).toEqual(['abcde', 'fghij']);
  });

  it('honours explicit newlines', () => {
    expect(wrapText('first\nsecond', 1000, at10)).toEqual(['first', 'second']);
  });
});

describe('truncateWithEllipsis', () => {
  it('trims characters until the ellipsis fits', () => {
    expect(truncateWithEllipsis('abcdefgh', 30, at10)).toBe('abcde…');
  });
});

describe('layoutText', () => {
  const style = { fontSize: 20, minFontSize: 10, lineHeight: 1, maxLines: 2 };

  it('uses the full font size when the text fits', () => {
    const layout = layoutText('short', { width: 100, height: 100 }, style, monospace);
    expect(layout).toEqual({ fontSize: 20, lineHeight: 20, lines: ['short'], truncated: false });
  });

  it('shrinks the font until the text fits within maxLines', () => {
    const layout = layoutText('aaaa bbbb cccc', { width: 60, height: 100 }, style, monospace);
    expect(layout.fontSize).toBeLessThan(20);
    expect(layout.lines.length).toBeLessThanOrEqual(2);
    expect(layout.truncated).toBe(false);
  });

  it('shrinks to respect the box height', () => {
    const layout = layoutText('aa bb', { width: 30, height: 25 }, style, monospace);
    expect(layout.lines.length * layout.lineHeight).toBeLessThanOrEqual(25);
  });

  it('truncates with an ellipsis at minFontSize when nothing fits', () => {
    const text = 'word '.repeat(40).trim();
    const layout = layoutText(text, { width: 50, height: 100 }, style, monospace);
    expect(layout.fontSize).toBe(10);
    expect(layout.lines).toHaveLength(2);
    expect(layout.lines[1]?.endsWith('…')).toBe(true);
    expect(layout.truncated).toBe(true);
  });
});
