import type { Layer, Scene } from '@cardboard/scene/types';
import {
  EMPTY_IMAGE_COLOR,
  FIELD_TAG_COLOR,
  FIELD_TAG_TEXT_COLOR,
  GUIDE_COLOR,
  HANDLE_SIZE_PX,
  HOVER_COLOR,
  SELECTION_COLOR,
} from '@/constants/editor.constants';
import { handlePoints } from '@/lib/editor/hit-test.util';
import type { Guide } from '@/types/editor.types';

interface OverlayInput {
  readonly scene: Scene;
  readonly selected: Layer | undefined;
  readonly hovered: Layer | undefined;
  readonly guides: readonly Guide[];
  readonly emptyImages: readonly Layer[];
  readonly unit: number;
}

export function drawOverlay(ctx: CanvasRenderingContext2D, input: OverlayInput): void {
  const { scene, selected, hovered, guides, emptyImages, unit } = input;
  ctx.save();

  ctx.setLineDash([6 * unit, 4 * unit]);
  ctx.lineWidth = unit;
  ctx.strokeStyle = EMPTY_IMAGE_COLOR;
  for (const layer of emptyImages) ctx.strokeRect(layer.x, layer.y, layer.width, layer.height);
  ctx.setLineDash([]);

  ctx.font = `600 ${11 * unit}px ui-monospace, monospace`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  for (const layer of scene.layers) {
    if (layer.type === 'rect' || !layer.field || !layer.visible) continue;
    const label = `?${layer.field.key}`;
    const width = ctx.measureText(label).width + 8 * unit;
    const height = 16 * unit;
    const top = Math.max(0, layer.y - height - 2 * unit);
    ctx.fillStyle = FIELD_TAG_COLOR;
    ctx.beginPath();
    ctx.roundRect(layer.x, top, width, height, 3 * unit);
    ctx.fill();
    ctx.fillStyle = FIELD_TAG_TEXT_COLOR;
    ctx.fillText(label, layer.x + 4 * unit, top + height / 2);
  }

  if (hovered && hovered.id !== selected?.id) {
    ctx.strokeStyle = HOVER_COLOR;
    ctx.lineWidth = unit;
    ctx.strokeRect(hovered.x, hovered.y, hovered.width, hovered.height);
  }

  ctx.strokeStyle = GUIDE_COLOR;
  ctx.lineWidth = unit;
  for (const guide of guides) {
    ctx.beginPath();
    if (guide.orientation === 'vertical') {
      ctx.moveTo(guide.position, 0);
      ctx.lineTo(guide.position, scene.height);
    } else {
      ctx.moveTo(0, guide.position);
      ctx.lineTo(scene.width, guide.position);
    }
    ctx.stroke();
  }

  if (selected) {
    ctx.strokeStyle = SELECTION_COLOR;
    ctx.lineWidth = 1.5 * unit;
    ctx.strokeRect(selected.x, selected.y, selected.width, selected.height);
    const size = HANDLE_SIZE_PX * unit;
    ctx.fillStyle = '#ffffff';
    for (const point of handlePoints(selected)) {
      ctx.fillRect(point.x - size / 2, point.y - size / 2, size, size);
      ctx.strokeRect(point.x - size / 2, point.y - size / 2, size, size);
    }
  }

  ctx.restore();
}
