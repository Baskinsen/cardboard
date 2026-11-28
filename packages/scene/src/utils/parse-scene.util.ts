import { sceneSchema } from '../schema.ts';
import type { Scene } from '../types.ts';

export function parseScene(input: unknown): Scene {
  return sceneSchema.parse(input);
}
