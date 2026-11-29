export const RENDER_CHECK_SCENE = {
  version: 2,
  background: {
    type: 'linear-gradient',
    angle: 135,
    stops: [
      { offset: 0, color: '#4f46e5' },
      { offset: 1, color: '#db2777' },
    ],
  },
  layers: [
    {
      id: 'title',
      type: 'text',
      x: 80,
      y: 80,
      width: 1040,
      height: 340,
      text: 'Title',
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
      type: 'text',
      x: 80,
      y: 500,
      width: 1040,
      height: 60,
      text: 'Rendered by @napi-rs/canvas',
      fontFamily: 'JetBrains Mono',
      fontSize: 32,
      minFontSize: 24,
      maxLines: 1,
      color: '#fde68a',
    },
  ],
} as const;

export const RENDER_CHECK_VALUES = { title: 'Cardboard render check' } as const;
