import type { Layer, Scene } from '@cardboard/scene/types';
import { UPLOADED_IMAGE_MAX_SIZE } from '@/constants/editor.constants';
import type { LayerType, Point } from '@/types/editor.types';
import type { UploadedImage } from '@/types/upload.types';

export function createLayer(type: LayerType, scene: Scene, id: string): Layer {
  const centered = (width: number, height: number) => ({
    id,
    x: Math.round((scene.width - width) / 2),
    y: Math.round((scene.height - height) / 2),
    width,
    height,
    opacity: 1,
    visible: true,
  });

  if (type === 'rect') {
    return {
      ...centered(400, 240),
      type,
      name: 'Rectangle',
      fill: { type: 'solid', color: '#6366f1' },
      cornerRadius: 0,
    };
  }
  if (type === 'text') {
    return {
      ...centered(800, 160),
      type,
      name: 'Text',
      text: 'Your text',
      fontFamily: 'Inter',
      fontWeight: 700,
      fontSize: 64,
      minFontSize: 32,
      lineHeight: 1.2,
      maxLines: 2,
      color: '#ffffff',
      align: 'left',
      verticalAlign: 'top',
    };
  }
  return {
    ...centered(240, 240),
    type,
    name: 'Image',
    src: '',
    fit: 'cover',
    cornerRadius: 0,
  };
}

export function createUploadedImageLayer(
  image: UploadedImage,
  scene: Scene,
  id: string,
  center?: Point,
): Layer {
  const scale = Math.min(
    1,
    UPLOADED_IMAGE_MAX_SIZE / image.width,
    UPLOADED_IMAGE_MAX_SIZE / image.height,
  );
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const middle = center ?? { x: scene.width / 2, y: scene.height / 2 };
  return {
    id,
    type: 'image',
    name: 'Image',
    x: Math.round(middle.x - width / 2),
    y: Math.round(middle.y - height / 2),
    width,
    height,
    opacity: 1,
    visible: true,
    src: image.src,
    fit: 'cover',
    cornerRadius: 0,
  };
}

export function layerLabel(layer: Layer): string {
  if (layer.name) return layer.name;
  if (layer.type === 'text') return layer.text || 'Text';
  return layer.type === 'rect' ? 'Rectangle' : 'Image';
}
