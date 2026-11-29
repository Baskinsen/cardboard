import { parseScene } from '@cardboard/scene/parse';
import { describe, expect, it } from 'vitest';
import { hitTestHandle, hitTestLayer } from './hit-test.util';

const rect = (id: string, x: number, visible = true) => ({
  id,
  type: 'rect',
  x,
  y: 0,
  width: 100,
  height: 100,
  visible,
  fill: { type: 'solid', color: '#000000' },
});

describe('hitTestLayer', () => {
  it('returns the topmost layer under the point', () => {
    const scene = parseScene({
      background: { type: 'solid', color: '#ffffff' },
      layers: [rect('bottom', 0), rect('top', 50)],
    });
    expect(hitTestLayer(scene, { x: 75, y: 50 })).toBe('top');
    expect(hitTestLayer(scene, { x: 25, y: 50 })).toBe('bottom');
  });

  it('skips hidden layers and returns null on empty space', () => {
    const scene = parseScene({
      background: { type: 'solid', color: '#ffffff' },
      layers: [rect('bottom', 0), rect('hidden', 0, false)],
    });
    expect(hitTestLayer(scene, { x: 50, y: 50 })).toBe('bottom');
    expect(hitTestLayer(scene, { x: 500, y: 50 })).toBeNull();
  });
});

describe('hitTestHandle', () => {
  const box = { x: 100, y: 100, width: 200, height: 100 };

  it('finds corner and edge handles within the radius', () => {
    expect(hitTestHandle(box, { x: 103, y: 98 }, 5)).toBe('nw');
    expect(hitTestHandle(box, { x: 300, y: 150 }, 5)).toBe('e');
    expect(hitTestHandle(box, { x: 200, y: 200 }, 5)).toBe('s');
  });

  it('returns null away from the handles', () => {
    expect(hitTestHandle(box, { x: 150, y: 150 }, 5)).toBeNull();
  });
});
