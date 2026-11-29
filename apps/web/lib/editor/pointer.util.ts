import type { Point } from '@/types/editor.types';

export function scenePoint(
  canvas: HTMLCanvasElement,
  sceneWidth: number,
  event: PointerEvent,
): Point {
  const rect = canvas.getBoundingClientRect();
  const unit = sceneWidth / rect.width;
  return { x: (event.clientX - rect.left) * unit, y: (event.clientY - rect.top) * unit };
}

export function sceneUnit(canvas: HTMLCanvasElement, sceneWidth: number): number {
  const width = canvas.getBoundingClientRect().width;
  return width > 0 ? sceneWidth / width : 1;
}
