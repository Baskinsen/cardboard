import { parseScene } from '@cardboard/scene/parse';
import { describe, expect, it } from 'vitest';
import { snapMove, snapResize, snapTargets } from './snap.util';

const scene = parseScene({
  width: 1200,
  height: 600,
  background: { type: 'solid', color: '#ffffff' },
  layers: [
    {
      id: 'a',
      type: 'rect',
      x: 100,
      y: 100,
      width: 200,
      height: 100,
      fill: { type: 'solid', color: '#000000' },
    },
    {
      id: 'b',
      type: 'rect',
      x: 700,
      y: 400,
      width: 100,
      height: 100,
      fill: { type: 'solid', color: '#000000' },
    },
  ],
});

describe('snapMove', () => {
  const targets = snapTargets(scene, 'b');

  it('snaps a left edge to another layer and reports a guide', () => {
    const result = snapMove({ x: 104, y: 400, width: 100, height: 100 }, targets, 6);
    expect(result.box.x).toBe(100);
    expect(result.guides).toContainEqual({ orientation: 'vertical', position: 100 });
  });

  it('snaps the centre to the canvas centre', () => {
    const result = snapMove({ x: 548, y: 400, width: 100, height: 100 }, targets, 6);
    expect(result.box.x).toBe(550);
  });

  it('leaves the box alone when nothing is within the threshold', () => {
    const box = { x: 420, y: 330, width: 100, height: 100 };
    expect(snapMove(box, targets, 6)).toEqual({ box, guides: [] });
  });
});

describe('snapResize', () => {
  it('snaps only the edge being dragged', () => {
    const targets = snapTargets(scene, 'b');
    const result = snapResize({ x: 700, y: 400, width: 497, height: 100 }, 'e', targets, 6, 8);
    expect(result.box).toEqual({ x: 700, y: 400, width: 500, height: 100 });
    expect(result.guides).toEqual([{ orientation: 'vertical', position: 1200 }]);
  });
});
