import { describe, expect, it } from 'vitest';
import { drawScene } from './draw-scene.ts';
import type { SceneContext, SceneGradient, SceneImage } from './types.ts';
import { parseScene } from './utils/parse-scene.util.ts';

function recordingContext() {
  const calls: string[] = [];
  const gradient: SceneGradient = {
    addColorStop: (offset, color) => calls.push(`stop ${offset} ${color}`),
  };
  const ctx: SceneContext<SceneImage> = {
    fillStyle: '',
    font: '',
    globalAlpha: 1,
    textAlign: 'left',
    textBaseline: 'alphabetic',
    save: () => calls.push('save'),
    restore: () => calls.push('restore'),
    beginPath: () => calls.push('beginPath'),
    clip: () => calls.push('clip'),
    fill: () => calls.push('fill'),
    fillRect: (x, y, w, h) => calls.push(`fillRect ${x} ${y} ${w} ${h}`),
    roundRect: (x, y, w, h, r) => calls.push(`roundRect ${x} ${y} ${w} ${h} ${r}`),
    fillText: (text) => calls.push(`fillText ${text} alpha=${ctx.globalAlpha}`),
    measureText: (text) => ({ width: text.length * 10 }),
    createLinearGradient: () => gradient,
    drawImage: (_image, ...args) => calls.push(`drawImage ${args.join(' ')}`),
  };
  return { ctx, calls };
}

const base = { background: { type: 'solid', color: '#000' } } as const;
const textLayer = {
  type: 'text',
  x: 0,
  y: 0,
  width: 500,
  height: 100,
  fontFamily: 'Inter',
  fontSize: 20,
  minFontSize: 10,
  color: '#fff',
} as const;

describe('drawScene', () => {
  it('paints the background over the whole card first', () => {
    const { ctx, calls } = recordingContext();
    drawScene(ctx, parseScene({ ...base, layers: [] }), { values: {}, images: new Map() });
    expect(calls).toEqual(['save', 'fillRect 0 0 1200 630', 'restore']);
  });

  it('skips hidden layers and applies opacity per layer', () => {
    const { ctx, calls } = recordingContext();
    const scene = parseScene({
      ...base,
      layers: [
        { ...textLayer, id: 'a', text: 'visible', opacity: 0.5 },
        { ...textLayer, id: 'b', text: 'hidden', visible: false },
      ],
    });
    drawScene(ctx, scene, { values: {}, images: new Map() });
    expect(calls.filter((call) => call.startsWith('fillText'))).toEqual([
      'fillText visible alpha=0.5',
    ]);
  });

  it('draws the URL value for a field layer and the typed text otherwise', () => {
    const scene = parseScene({
      ...base,
      layers: [
        { ...textLayer, id: 't', text: 'Default title', field: { key: 'title' } },
        { ...textLayer, id: 'f', text: 'cardboard.dev' },
      ],
    });
    const withValue = recordingContext();
    drawScene(withValue.ctx, scene, { values: { title: 'Ada' }, images: new Map() });
    expect(withValue.calls).toContain('fillText Ada alpha=1');
    expect(withValue.calls).toContain('fillText cardboard.dev alpha=1');

    const withoutValue = recordingContext();
    drawScene(withoutValue.ctx, scene, { values: {}, images: new Map() });
    expect(withoutValue.calls).toContain('fillText Default title alpha=1');
  });

  it('adds every gradient stop', () => {
    const { ctx, calls } = recordingContext();
    const scene = parseScene({
      background: {
        type: 'linear-gradient',
        angle: 90,
        stops: [
          { offset: 0, color: '#000' },
          { offset: 1, color: '#fff' },
        ],
      },
      layers: [],
    });
    drawScene(ctx, scene, { values: {}, images: new Map() });
    expect(calls).toEqual([
      'save',
      'stop 0 #000',
      'stop 1 #fff',
      'fillRect 0 0 1200 630',
      'restore',
    ]);
  });

  it('clips rounded images and skips images that were not loaded', () => {
    const { ctx, calls } = recordingContext();
    const image = {
      type: 'image',
      x: 10,
      y: 10,
      width: 100,
      height: 100,
      cornerRadius: 50,
    } as const;
    const scene = parseScene({
      ...base,
      layers: [
        { ...image, id: 'a', src: '{{avatar}}' },
        { ...image, id: 'b', src: 'missing.png' },
      ],
    });
    drawScene(ctx, scene, {
      values: { avatar: 'a.png' },
      images: new Map([['a.png', { width: 100, height: 100 }]]),
    });
    expect(calls.filter((call) => call.startsWith('drawImage') || call === 'clip')).toEqual([
      'clip',
      'drawImage 0 0 100 100 10 10 100 100',
    ]);
  });
});
