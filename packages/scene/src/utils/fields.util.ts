import { FIELD_KEY_MAX_LENGTH, RESERVED_FIELD_KEYS } from '../constants.ts';
import type { FieldValues, ImageLayer, Scene, SceneField, TextLayer } from '../types.ts';

export function layerText(layer: TextLayer, values: FieldValues): string {
  return layer.field ? (values[layer.field.key] ?? layer.text) : layer.text;
}

export function layerImageSource(layer: ImageLayer, values: FieldValues): string {
  const src = layer.field ? (values[layer.field.key] ?? layer.src) : layer.src;
  return src.trim();
}

export function listFields(scene: Scene): SceneField[] {
  const fields = new Map<string, SceneField>();
  for (const layer of scene.layers) {
    if (layer.type === 'rect' || !layer.field || fields.has(layer.field.key)) continue;
    fields.set(layer.field.key, {
      key: layer.field.key,
      type: layer.type,
      layerId: layer.id,
      defaultValue: layer.type === 'text' ? layer.text : layer.src,
    });
  }
  return [...fields.values()];
}

export function resolveImageSources(scene: Scene, values: FieldValues): string[] {
  const sources = new Set<string>();
  for (const layer of scene.layers) {
    if (layer.type !== 'image' || !layer.visible) continue;
    const src = layerImageSource(layer, values);
    if (src) sources.add(src);
  }
  return [...sources];
}

export function toFieldKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, FIELD_KEY_MAX_LENGTH);
}

export function uniqueFieldKey(base: string, taken: ReadonlySet<string>): string {
  const unavailable = (key: string) => taken.has(key) || RESERVED_FIELD_KEYS.includes(key);
  const root = toFieldKey(base) || 'field';
  if (!unavailable(root)) return root;
  for (let suffix = 2; ; suffix++) {
    const candidate = `${root.slice(0, FIELD_KEY_MAX_LENGTH - String(suffix).length - 1)}_${suffix}`;
    if (!unavailable(candidate)) return candidate;
  }
}
