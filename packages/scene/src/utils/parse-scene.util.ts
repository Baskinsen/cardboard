import { sceneSchema } from '../schema.ts';
import type { Scene } from '../types.ts';
import { migrateScene } from './migrate-scene.util.ts';

export function parseScene(input: unknown): Scene {
  return sceneSchema.parse(migrateScene(input));
}
