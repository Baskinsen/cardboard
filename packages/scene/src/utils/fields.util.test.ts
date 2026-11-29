import { describe, expect, it } from 'vitest';
import { listFields, resolveImageSources, toFieldKey, uniqueFieldKey } from './fields.util.ts';
import { parseScene } from './parse-scene.util.ts';

const text = (id: string, value: string, key?: string) => ({
  id,
  type: 'text',
  x: 0,
  y: 0,
  width: 100,
  height: 50,
  text: value,
  ...(key ? { field: { key } } : {}),
  fontFamily: 'Inter',
  fontSize: 20,
  minFontSize: 10,
  color: '#ffffff',
});

const image = (id: string, src: string, key?: string, visible = true) => ({
  id,
  type: 'image',
  x: 0,
  y: 0,
  width: 10,
  height: 10,
  src,
  visible,
  ...(key ? { field: { key } } : {}),
});

const scene = parseScene({
  background: { type: 'solid', color: '#000000' },
  layers: [
    text('t', 'Default title', 'title'),
    text('f', 'cardboard.dev'),
    text('t2', 'Repeat', 'title'),
    image('a', 'https://example.com/default.png', 'avatar'),
    image('h', 'https://hidden.example/x.png', undefined, false),
  ],
});

describe('listFields', () => {
  it('lists each field key once with its first layer and default value', () => {
    expect(listFields(scene)).toEqual([
      { key: 'title', type: 'text', layerId: 't', defaultValue: 'Default title' },
      {
        key: 'avatar',
        type: 'image',
        layerId: 'a',
        defaultValue: 'https://example.com/default.png',
      },
    ]);
  });
});

describe('resolveImageSources', () => {
  it('uses the URL value when given, the default otherwise, and skips hidden layers', () => {
    expect(resolveImageSources(scene, {})).toEqual(['https://example.com/default.png']);
    expect(resolveImageSources(scene, { avatar: ' https://example.com/me.png ' })).toEqual([
      'https://example.com/me.png',
    ]);
  });
});

describe('field keys', () => {
  it('turns a layer name into a URL-safe key', () => {
    expect(toFieldKey('Author Name!')).toBe('author_name');
    expect(toFieldKey('  ')).toBe('');
  });

  it('adds a number when the key is already used', () => {
    expect(uniqueFieldKey('Title', new Set(['title', 'title_2']))).toBe('title_3');
    expect(uniqueFieldKey('', new Set())).toBe('field');
    expect(uniqueFieldKey('S', new Set())).toBe('s_2');
  });
});
