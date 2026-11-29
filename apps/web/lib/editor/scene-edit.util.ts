import type { Box, Layer, Scene } from '@cardboard/scene/types';
import type { LayerOrderDirection } from '@/types/editor.types';

export function findLayer(scene: Scene, id: string | null): Layer | undefined {
  return id === null ? undefined : scene.layers.find((layer) => layer.id === id);
}

export function addLayer(scene: Scene, layer: Layer): Scene {
  return { ...scene, layers: [...scene.layers, layer] };
}

export function replaceLayer(scene: Scene, next: Layer): Scene {
  return {
    ...scene,
    layers: scene.layers.map((layer) => (layer.id === next.id ? next : layer)),
  };
}

export function setLayerBox(scene: Scene, id: string, box: Box): Scene {
  return {
    ...scene,
    layers: scene.layers.map((layer) =>
      layer.id === id
        ? { ...layer, x: box.x, y: box.y, width: box.width, height: box.height }
        : layer,
    ),
  };
}

export function removeLayer(scene: Scene, id: string): Scene {
  return { ...scene, layers: scene.layers.filter((layer) => layer.id !== id) };
}

export function moveLayer(scene: Scene, id: string, direction: LayerOrderDirection): Scene {
  const index = scene.layers.findIndex((layer) => layer.id === id);
  const target = direction === 'up' ? index + 1 : index - 1;
  if (index < 0 || target < 0 || target >= scene.layers.length) return scene;
  const layers = [...scene.layers];
  const [layer] = layers.splice(index, 1);
  if (!layer) return scene;
  layers.splice(target, 0, layer);
  return { ...scene, layers };
}
