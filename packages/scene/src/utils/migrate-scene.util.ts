import { SCENE_VERSION } from '../constants.ts';
import { versionedSceneSchema } from '../schema.ts';
import type { SceneMigration, VersionedScene } from '../types.ts';

const MIGRATIONS: readonly SceneMigration[] = [(scene) => ({ ...scene, version: 1 })];

export function migrateScene(input: unknown): unknown {
  const parsed = versionedSceneSchema.safeParse(input);
  if (!parsed.success) return input;

  let scene: VersionedScene = parsed.data;
  for (let version = scene.version ?? 0; version < SCENE_VERSION; version++) {
    const migrate = MIGRATIONS[version];
    if (!migrate) break;
    scene = migrate(scene);
  }
  return scene;
}
