import { drawScene } from '@cardboard/scene/draw';
import { layerImageSource, resolveImageSources } from '@cardboard/scene/fields';
import type { EditorState } from '@/types/editor-store.types';
import type { ImageCache } from '@/lib/editor/image-cache';
import { browserImageUrl } from '@/lib/editor/image-source.util';
import { drawOverlay } from '@/lib/editor/overlay.util';
import { sampleFieldValues } from '@/lib/editor/field-values.util';
import { findLayer } from '@/lib/editor/scene-edit.util';

export function renderFrame(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  state: EditorState,
  images: ImageCache,
): void {
  const { scene } = state;
  const ratio = window.devicePixelRatio || 1;
  const width = Math.round(scene.width * ratio);
  const height = Math.round(scene.height * ratio);
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, scene.width, scene.height);

  const values = state.previewing ? sampleFieldValues(state.sampleValues) : {};
  const loaded = images.resolve(resolveImageSources(scene, values), browserImageUrl);
  const drawn = state.editingId
    ? {
        ...scene,
        layers: scene.layers.map((layer) =>
          layer.id === state.editingId ? { ...layer, visible: false } : layer,
        ),
      }
    : scene;
  drawScene<HTMLImageElement>(ctx, drawn, { values, images: loaded });

  if (state.previewing) return;
  const rect = canvas.getBoundingClientRect();
  drawOverlay(ctx, {
    scene,
    selected: findLayer(scene, state.selectedId),
    hovered: findLayer(scene, state.hoveredId),
    guides: state.guides,
    emptyImages: scene.layers.filter(
      (layer) =>
        layer.type === 'image' && layer.visible && !loaded.has(layerImageSource(layer, values)),
    ),
    unit: rect.width > 0 ? scene.width / rect.width : 1,
  });
}
