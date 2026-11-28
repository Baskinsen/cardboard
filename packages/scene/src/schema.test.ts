import { describe, expect, it } from 'vitest';
import { parseScene } from './utils/parse-scene.util.ts';

const text = {
  id: 't',
  type: 'text',
  x: 0,
  y: 0,
  width: 100,
  height: 50,
  text: 'Hi',
  fontFamily: 'Inter',
  fontSize: 40,
  minFontSize: 20,
  color: '#fff',
};

describe('parseScene', () => {
  it('applies defaults for size, opacity, visibility and text style', () => {
    const scene = parseScene({ background: { type: 'solid', color: '#000' }, layers: [text] });
    expect(scene.width).toBe(1200);
    expect(scene.height).toBe(630);
    expect(scene.layers[0]).toMatchObject({
      opacity: 1,
      visible: true,
      fontWeight: 400,
      maxLines: 3,
      align: 'left',
    });
  });

  it('rejects a font outside the bundled set', () => {
    expect(() =>
      parseScene({
        background: { type: 'solid', color: '#000' },
        layers: [{ ...text, fontFamily: 'Comic Sans' }],
      }),
    ).toThrow();
  });

  it('rejects minFontSize larger than fontSize', () => {
    expect(() =>
      parseScene({
        background: { type: 'solid', color: '#000' },
        layers: [{ ...text, minFontSize: 60 }],
      }),
    ).toThrow(/minFontSize/);
  });

  it('rejects duplicate layer ids', () => {
    expect(() =>
      parseScene({ background: { type: 'solid', color: '#000' }, layers: [text, text] }),
    ).toThrow(/unique/);
  });

  it('rejects a gradient with fewer than two stops', () => {
    expect(() =>
      parseScene({
        background: { type: 'linear-gradient', angle: 90, stops: [{ offset: 0, color: '#000' }] },
        layers: [],
      }),
    ).toThrow();
  });

  it('rejects colours that are not hex', () => {
    expect(() => parseScene({ background: { type: 'solid', color: 'red' }, layers: [] })).toThrow(
      /hex/,
    );
  });
});
