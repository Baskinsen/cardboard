import type { Box, Scene } from '@cardboard/scene/types';
import { RESIZE_HANDLES } from '@/constants/editor.constants';
import type { HandlePoint, Point, ResizeHandle } from '@/types/editor.types';

export function containsPoint(box: Box, point: Point): boolean {
  return (
    point.x >= box.x &&
    point.x <= box.x + box.width &&
    point.y >= box.y &&
    point.y <= box.y + box.height
  );
}

export function hitTestLayer(scene: Scene, point: Point): string | null {
  for (let index = scene.layers.length - 1; index >= 0; index--) {
    const layer = scene.layers[index];
    if (layer && layer.visible && containsPoint(layer, point)) return layer.id;
  }
  return null;
}

export function handlePoints(box: Box): HandlePoint[] {
  const xs = { w: box.x, c: box.x + box.width / 2, e: box.x + box.width };
  const ys = { n: box.y, c: box.y + box.height / 2, s: box.y + box.height };
  return RESIZE_HANDLES.map((handle) => ({
    handle,
    x: handle.includes('w') ? xs.w : handle.includes('e') ? xs.e : xs.c,
    y: handle.includes('n') ? ys.n : handle.includes('s') ? ys.s : ys.c,
  }));
}

export function hitTestHandle(box: Box, point: Point, radius: number): ResizeHandle | null {
  for (const candidate of handlePoints(box)) {
    if (Math.abs(point.x - candidate.x) <= radius && Math.abs(point.y - candidate.y) <= radius) {
      return candidate.handle;
    }
  }
  return null;
}
