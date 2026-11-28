import type {
  Box,
  Fill,
  ImageLayer,
  RectLayer,
  RenderData,
  Scene,
  SceneContext,
  SceneImage,
  TextLayer,
} from './types.ts';
import { fontString } from './utils/font.util.ts';
import { gradientLine, placeImage, textAnchorX } from './utils/geometry.util.ts';
import { substitutePlaceholders } from './utils/placeholders.util.ts';
import { layoutText } from './utils/text-layout.util.ts';

export function drawScene<TImage extends SceneImage>(
  ctx: SceneContext<TImage>,
  scene: Scene,
  data: RenderData<TImage>,
): void {
  ctx.save();
  ctx.fillStyle = paint(ctx, scene.background, {
    x: 0,
    y: 0,
    width: scene.width,
    height: scene.height,
  });
  ctx.fillRect(0, 0, scene.width, scene.height);

  for (const layer of scene.layers) {
    if (!layer.visible) continue;
    ctx.save();
    ctx.globalAlpha = layer.opacity;
    if (layer.type === 'rect') drawRect(ctx, layer);
    else if (layer.type === 'text') drawText(ctx, layer, data);
    else drawImageLayer(ctx, layer, data);
    ctx.restore();
  }

  ctx.restore();
}

function paint<TImage extends SceneImage>(
  ctx: SceneContext<TImage>,
  fill: Fill,
  box: Box,
): string | object {
  if (fill.type === 'solid') return fill.color;
  const line = gradientLine(box, fill.angle);
  const gradient = ctx.createLinearGradient(line.x0, line.y0, line.x1, line.y1);
  for (const stop of fill.stops) gradient.addColorStop(stop.offset, stop.color);
  return gradient;
}

function drawRect<TImage extends SceneImage>(ctx: SceneContext<TImage>, layer: RectLayer): void {
  ctx.fillStyle = paint(ctx, layer.fill, layer);
  if (layer.cornerRadius > 0) {
    ctx.beginPath();
    ctx.roundRect(layer.x, layer.y, layer.width, layer.height, layer.cornerRadius);
    ctx.fill();
    return;
  }
  ctx.fillRect(layer.x, layer.y, layer.width, layer.height);
}

function drawText<TImage extends SceneImage>(
  ctx: SceneContext<TImage>,
  layer: TextLayer,
  data: RenderData<TImage>,
): void {
  const text = substitutePlaceholders(layer.text, data.values);
  const layout = layoutText(text, layer, layer, (value, size) => {
    ctx.font = fontString(layer.fontFamily, layer.fontWeight, size);
    return ctx.measureText(value).width;
  });

  const blockHeight = layout.lines.length * layout.lineHeight;
  const offset =
    layer.verticalAlign === 'middle'
      ? (layer.height - blockHeight) / 2
      : layer.verticalAlign === 'bottom'
        ? layer.height - blockHeight
        : 0;

  ctx.font = fontString(layer.fontFamily, layer.fontWeight, layout.fontSize);
  ctx.fillStyle = layer.color;
  ctx.textAlign = layer.align;
  ctx.textBaseline = 'middle';
  const x = textAnchorX(layer, layer.align);
  layout.lines.forEach((line, index) => {
    ctx.fillText(line, x, layer.y + offset + (index + 0.5) * layout.lineHeight);
  });
}

function drawImageLayer<TImage extends SceneImage>(
  ctx: SceneContext<TImage>,
  layer: ImageLayer,
  data: RenderData<TImage>,
): void {
  const image = data.images.get(substitutePlaceholders(layer.src, data.values).trim());
  if (!image) return;

  if (layer.cornerRadius > 0) {
    ctx.beginPath();
    ctx.roundRect(layer.x, layer.y, layer.width, layer.height, layer.cornerRadius);
    ctx.clip();
  }
  const p = placeImage(image, layer, layer.fit);
  ctx.drawImage(image, p.sx, p.sy, p.sw, p.sh, p.dx, p.dy, p.dw, p.dh);
}
