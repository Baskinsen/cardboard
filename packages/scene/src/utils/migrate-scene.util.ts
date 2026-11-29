import { LEGACY_PLACEHOLDER_PATTERN, SCENE_VERSION } from '../constants.ts';
import { legacyLayerSchema, versionedSceneSchema } from '../schema.ts';
import type { SceneMigration, VersionedScene } from '../types.ts';
import { toFieldKey } from './fields.util.ts';

const MIGRATIONS: readonly SceneMigration[] = [
  (scene) => ({ ...scene, version: 1 }),
  (scene) => ({
    ...scene,
    version: 2,
    layers: Array.isArray(scene.layers) ? scene.layers.map(placeholderToField) : scene.layers,
  }),
];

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

function placeholderToField(input: unknown): unknown {
  const parsed = legacyLayerSchema.safeParse(input);
  if (!parsed.success) return input;
  const layer = parsed.data;
  const property = layer.type === 'text' ? 'text' : layer.type === 'image' ? 'src' : null;
  const source = property ? layer[property] : undefined;
  if (!property || source === undefined) return input;

  const [first] = source.matchAll(LEGACY_PLACEHOLDER_PATTERN);
  const key = first?.[1] ? toFieldKey(first[1]) : '';
  if (!key) return input;

  const fallback =
    property === 'text'
      ? source.replace(LEGACY_PLACEHOLDER_PATTERN, (_match, name: string) => humanize(name))
      : source.replace(LEGACY_PLACEHOLDER_PATTERN, '').trim();
  return { ...layer, [property]: fallback, field: { key } };
}

function humanize(name: string): string {
  const words = name.replace(/_+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
