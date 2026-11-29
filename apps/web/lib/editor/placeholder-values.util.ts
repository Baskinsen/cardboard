import { listPlaceholders } from '@cardboard/scene/placeholders';
import type { PlaceholderValues, Scene } from '@cardboard/scene/types';

export function editModeValues(scene: Scene): PlaceholderValues {
  return Object.fromEntries(listPlaceholders(scene).map((name) => [name, `{{${name}}}`]));
}

export function previewModeValues(scene: Scene, samples: PlaceholderValues): PlaceholderValues {
  return Object.fromEntries(listPlaceholders(scene).map((name) => [name, samples[name] ?? '']));
}
