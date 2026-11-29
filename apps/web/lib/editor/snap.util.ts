import type { Box, Scene } from '@cardboard/scene/types';
import type { Guide, ResizeHandle, SnapResult, SnapTargets } from '@/types/editor.types';

interface Match {
  readonly offset: number;
  readonly position: number;
}

export function snapTargets(scene: Scene, excludeId: string): SnapTargets {
  const vertical = [0, scene.width / 2, scene.width];
  const horizontal = [0, scene.height / 2, scene.height];
  for (const layer of scene.layers) {
    if (layer.id === excludeId || !layer.visible) continue;
    vertical.push(layer.x, layer.x + layer.width / 2, layer.x + layer.width);
    horizontal.push(layer.y, layer.y + layer.height / 2, layer.y + layer.height);
  }
  return { vertical, horizontal };
}

function nearest(
  candidates: readonly number[],
  targets: readonly number[],
  threshold: number,
): Match | null {
  let best: Match | null = null;
  for (const candidate of candidates) {
    for (const target of targets) {
      const offset = target - candidate;
      if (Math.abs(offset) > threshold) continue;
      if (!best || Math.abs(offset) < Math.abs(best.offset)) best = { offset, position: target };
    }
  }
  return best;
}

export function snapMove(box: Box, targets: SnapTargets, threshold: number): SnapResult {
  const matchX = nearest(
    [box.x, box.x + box.width / 2, box.x + box.width],
    targets.vertical,
    threshold,
  );
  const matchY = nearest(
    [box.y, box.y + box.height / 2, box.y + box.height],
    targets.horizontal,
    threshold,
  );
  const guides: Guide[] = [];
  if (matchX) guides.push({ orientation: 'vertical', position: matchX.position });
  if (matchY) guides.push({ orientation: 'horizontal', position: matchY.position });
  return {
    box: {
      x: box.x + (matchX?.offset ?? 0),
      y: box.y + (matchY?.offset ?? 0),
      width: box.width,
      height: box.height,
    },
    guides,
  };
}

export function snapResize(
  box: Box,
  handle: ResizeHandle,
  targets: SnapTargets,
  threshold: number,
  minSize: number,
): SnapResult {
  let left = box.x;
  let top = box.y;
  let right = box.x + box.width;
  let bottom = box.y + box.height;
  const guides: Guide[] = [];

  const snapEdge = (edge: number, list: readonly number[], orientation: Guide['orientation']) => {
    const match = nearest([edge], list, threshold);
    if (!match) return edge;
    guides.push({ orientation, position: match.position });
    return match.position;
  };

  if (handle.includes('w'))
    left = Math.min(snapEdge(left, targets.vertical, 'vertical'), right - minSize);
  if (handle.includes('e'))
    right = Math.max(snapEdge(right, targets.vertical, 'vertical'), left + minSize);
  if (handle.includes('n'))
    top = Math.min(snapEdge(top, targets.horizontal, 'horizontal'), bottom - minSize);
  if (handle.includes('s'))
    bottom = Math.max(snapEdge(bottom, targets.horizontal, 'horizontal'), top + minSize);

  return { box: { x: left, y: top, width: right - left, height: bottom - top }, guides };
}
