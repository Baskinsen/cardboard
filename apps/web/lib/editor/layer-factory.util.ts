import type { Layer, Scene } from '@cardboard/scene/types';
import type { LayerType } from '@/types/editor.types';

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
      text: 'Your title',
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

export function layerLabel(layer: Layer): string {
  if (layer.name) return layer.name;
  if (layer.type === 'text') return layer.text || 'Text';
  return layer.type === 'rect' ? 'Rectangle' : 'Image';
}
