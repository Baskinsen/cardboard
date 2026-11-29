import { describe, expect, it } from 'vitest';
import { SCENE_VERSION } from '../constants.ts';
import { migrateScene } from './migrate-scene.util.ts';
import { parseScene } from './parse-scene.util.ts';

const background = { type: 'solid', color: '#000000' };

describe('migrateScene', () => {
  it('upgrades a scene saved before versioning to the current version', () => {
    expect(migrateScene({ background, layers: [] })).toEqual({
      background,
      layers: [],
      version: SCENE_VERSION,
    });
  });

  it('leaves a current scene unchanged', () => {
    const scene = { version: SCENE_VERSION, background, layers: [] };
    expect(migrateScene(scene)).toEqual(scene);
  });

  it('passes input that is not an object through for the schema to reject', () => {
    expect(migrateScene('nope')).toBe('nope');
  });
});

describe('parseScene with versions', () => {
  it('rejects a scene from a newer version than this code knows', () => {
    expect(() => parseScene({ version: SCENE_VERSION + 1, background, layers: [] })).toThrow();
  });

  it('round-trips through JSON without changing the scene', () => {
    const scene = parseScene({
      background,
      layers: [
        {
          id: 'title',
          type: 'text',
          x: 80,
          y: 80,
          width: 1040,
          height: 200,
          text: '{{title}}',
          fontFamily: 'Inter',
          fontWeight: 700,
          fontSize: 64,
          minFontSize: 32,
          color: '#ffffff',
        },
        { id: 'box', type: 'rect', x: 0, y: 0, width: 10, height: 10, fill: background },
      ],
    });
    expect(parseScene(JSON.parse(JSON.stringify(scene)))).toEqual(scene);
  });
});
