import { PLACEHOLDER_PATTERN } from '../constants.ts';
import type { PlaceholderValues, Scene } from '../types.ts';

export function substitutePlaceholders(template: string, values: PlaceholderValues): string {
  return template.replace(PLACEHOLDER_PATTERN, (_match, name: string) => values[name] ?? '');
}

export function listPlaceholders(scene: Scene): string[] {
  const names = new Set<string>();
  for (const layer of scene.layers) {
    const source = layer.type === 'text' ? layer.text : layer.type === 'image' ? layer.src : '';
    for (const match of source.matchAll(PLACEHOLDER_PATTERN)) {
      if (match[1]) names.add(match[1]);
    }
  }
  return [...names];
}

export function resolveImageSources(scene: Scene, values: PlaceholderValues): string[] {
  const sources = new Set<string>();
  for (const layer of scene.layers) {
    if (layer.type !== 'image' || !layer.visible) continue;
    const src = substitutePlaceholders(layer.src, values).trim();
    if (src) sources.add(src);
  }
  return [...sources];
}
