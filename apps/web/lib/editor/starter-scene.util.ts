import { parseScene } from '@cardboard/scene/parse';
import type { Scene } from '@cardboard/scene/types';

export function createStarterScene(): Scene {
  return parseScene({
    version: 2,
    background: {
      type: 'linear-gradient',
      angle: 135,
      stops: [
        { offset: 0, color: '#0f172a' },
        { offset: 1, color: '#312e81' },
      ],
    },
    layers: [
      {
        id: 'title',
        name: 'Title',
        type: 'text',
        x: 80,
        y: 80,
        width: 1040,
        height: 300,
        text: 'How I built Cardboard',
        field: { key: 'title' },
        fontFamily: 'Inter',
        fontWeight: 700,
        fontSize: 80,
        minFontSize: 40,
        maxLines: 3,
        color: '#ffffff',
      },
      {
        id: 'footer',
        name: 'Footer',
        type: 'text',
        x: 80,
        y: 500,
        width: 1040,
        height: 50,
        text: 'cardboard.dev',
        fontFamily: 'JetBrains Mono',
        fontSize: 28,
        minFontSize: 20,
        maxLines: 1,
        color: '#a5b4fc',
      },
    ],
  });
}
