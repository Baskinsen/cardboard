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

describe('migrateScene from version 1 placeholders to fields', () => {
  const text = (value: string) => ({
    id: 't',
    type: 'text',
    x: 0,
    y: 0,
    width: 100,
    height: 50,
    text: value,
    fontFamily: 'Inter',
    fontSize: 20,
    minFontSize: 10,
    color: '#ffffff',
  });

  it('turns a {{title}} text layer into a field with readable default text', () => {
    const scene = parseScene({ version: 1, background, layers: [text('{{ title }}')] });
    expect(scene.layers[0]).toMatchObject({ text: 'Title', field: { key: 'title' } });
  });

  it('keeps the surrounding words of mixed text as the default', () => {
    const scene = parseScene({ version: 1, background, layers: [text('by {{author_name}}')] });
    expect(scene.layers[0]).toMatchObject({
      text: 'by Author name',
      field: { key: 'author_name' },
    });
  });

  it('turns an {{avatar}} image source into an image field with no default', () => {
    const scene = parseScene({
      version: 1,
      background,
      layers: [{ id: 'a', type: 'image', x: 0, y: 0, width: 10, height: 10, src: '{{avatar}}' }],
    });
    expect(scene.layers[0]).toMatchObject({ src: '', field: { key: 'avatar' } });
  });

  it('leaves plain text layers without a field', () => {
    const scene = parseScene({ version: 1, background, layers: [text('cardboard.dev')] });
    expect(scene.layers[0]).not.toHaveProperty('field');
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
