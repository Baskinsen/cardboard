import { parseScene } from '@cardboard/scene/parse';
import { describe, expect, it } from 'vitest';
import { moveLayer, removeLayer, setLayerBox } from './scene-edit.util';

const fill = { type: 'solid', color: '#000000' };
const scene = parseScene({
  background: fill,
  layers: ['a', 'b', 'c'].map((id) => ({
    id,
    type: 'rect',
    x: 0,
    y: 0,
    width: 10,
    height: 10,
    fill,
  })),
});
const ids = (s: typeof scene) => s.layers.map((layer) => layer.id);

describe('scene edits', () => {
  it('moves a layer up and down the stack', () => {
    expect(ids(moveLayer(scene, 'a', 'up'))).toEqual(['b', 'a', 'c']);
    expect(ids(moveLayer(scene, 'c', 'down'))).toEqual(['a', 'c', 'b']);
  });

  it('returns the same scene when a layer is already at the end', () => {
    expect(moveLayer(scene, 'c', 'up')).toBe(scene);
    expect(moveLayer(scene, 'a', 'down')).toBe(scene);
  });

  it('removes a layer and sets a box without touching others', () => {
    expect(ids(removeLayer(scene, 'b'))).toEqual(['a', 'c']);
    const moved = setLayerBox(scene, 'b', { x: 5, y: 6, width: 7, height: 8 });
    expect(moved.layers[1]).toMatchObject({ x: 5, y: 6, width: 7, height: 8 });
    expect(moved.layers[0]).toBe(scene.layers[0]);
  });
});
