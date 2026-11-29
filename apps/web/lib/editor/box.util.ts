import type { Box } from '@cardboard/scene/types';
import type { ResizeHandle } from '@/types/editor.types';

export function moveBox(start: Box, dx: number, dy: number): Box {
  return { x: start.x + dx, y: start.y + dy, width: start.width, height: start.height };
}

export function resizeBox(
  start: Box,
  handle: ResizeHandle,
  dx: number,
  dy: number,
  minSize: number,
): Box {
  let left = start.x;
  let top = start.y;
  let right = start.x + start.width;
  let bottom = start.y + start.height;
  if (handle.includes('w')) left = Math.min(left + dx, right - minSize);
  if (handle.includes('e')) right = Math.max(right + dx, left + minSize);
  if (handle.includes('n')) top = Math.min(top + dy, bottom - minSize);
  if (handle.includes('s')) bottom = Math.max(bottom + dy, top + minSize);
  return { x: left, y: top, width: right - left, height: bottom - top };
}

export function roundBox(box: Box): Box {
  const x = Math.round(box.x);
  const y = Math.round(box.y);
  return {
    x,
    y,
    width: Math.max(1, Math.round(box.x + box.width) - x),
    height: Math.max(1, Math.round(box.y + box.height) - y),
  };
}
