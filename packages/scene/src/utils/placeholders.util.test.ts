import { describe, expect, it } from 'vitest';
import { parseScene } from './parse-scene.util.ts';
import {
  listPlaceholders,
  resolveImageSources,
  substitutePlaceholders,
} from './placeholders.util.ts';

const scene = parseScene({
  background: { type: 'solid', color: '#000000' },
  layers: [
    {
      id: 't',
      type: 'text',
      x: 0,
      y: 0,
      width: 100,
      height: 50,
      text: '{{title}} by {{ author }}',
      fontFamily: 'Inter',
      fontSize: 20,
      minFontSize: 10,
      color: '#ffffff',
    },
    { id: 'i', type: 'image', x: 0, y: 0, width: 10, height: 10, src: '{{avatar}}' },
    {
      id: 'h',
      type: 'image',
      x: 0,
      y: 0,
      width: 10,
      height: 10,
      src: 'https://hidden.example/x.png',
      visible: false,
    },
  ],
});

describe('substitutePlaceholders', () => {
  it('replaces known placeholders, allowing spaces inside the braces', () => {
    expect(
      substitutePlaceholders('{{title}} by {{ author }}', { title: 'Hello', author: 'Ada' }),
    ).toBe('Hello by Ada');
  });

  it('replaces unknown placeholders with an empty string', () => {
    expect(substitutePlaceholders('Hi {{name}}!', {})).toBe('Hi !');
  });

  it('leaves text without placeholders unchanged', () => {
    expect(substitutePlaceholders('plain {text}', { text: 'x' })).toBe('plain {text}');
  });
});

describe('listPlaceholders', () => {
  it('lists each placeholder used in text and image sources once', () => {
    expect(listPlaceholders(scene)).toEqual(['title', 'author', 'avatar']);
  });
});

describe('resolveImageSources', () => {
  it('returns substituted sources of visible image layers, skipping empty ones', () => {
    expect(resolveImageSources(scene, { avatar: 'https://cdn.example/a.png' })).toEqual([
      'https://cdn.example/a.png',
    ]);
    expect(resolveImageSources(scene, {})).toEqual([]);
  });
});
