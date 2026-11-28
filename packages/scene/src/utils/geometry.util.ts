import type { Box, GradientLine, ImagePlacement, SceneImage } from '../types.ts';

export function gradientLine(box: Box, angleDegrees: number): GradientLine {
  const radians = (angleDegrees * Math.PI) / 180;
  const dx = Math.sin(radians);
  const dy = -Math.cos(radians);
  const halfLength = (Math.abs(box.width * dx) + Math.abs(box.height * dy)) / 2;
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  return {
    x0: cx - dx * halfLength,
    y0: cy - dy * halfLength,
    x1: cx + dx * halfLength,
    y1: cy + dy * halfLength,
  };
}

export function placeImage(image: SceneImage, box: Box, fit: 'cover' | 'contain'): ImagePlacement {
  const imageRatio = image.width / image.height;
  const boxRatio = box.width / box.height;

  if (fit === 'contain') {
    const dw = imageRatio > boxRatio ? box.width : box.height * imageRatio;
    const dh = imageRatio > boxRatio ? box.width / imageRatio : box.height;
    return {
      sx: 0,
      sy: 0,
      sw: image.width,
      sh: image.height,
      dx: box.x + (box.width - dw) / 2,
      dy: box.y + (box.height - dh) / 2,
      dw,
      dh,
    };
  }

  const sw = imageRatio > boxRatio ? image.height * boxRatio : image.width;
  const sh = imageRatio > boxRatio ? image.height : image.width / boxRatio;
  return {
    sx: (image.width - sw) / 2,
    sy: (image.height - sh) / 2,
    sw,
    sh,
    dx: box.x,
    dy: box.y,
    dw: box.width,
    dh: box.height,
  };
}

export function textAnchorX(box: Box, align: 'left' | 'center' | 'right'): number {
  if (align === 'center') return box.x + box.width / 2;
  if (align === 'right') return box.x + box.width;
  return box.x;
}
