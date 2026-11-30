export const API_STATUS_TIMEOUT_MS = 1500;

export const GITHUB_URL = 'https://github.com/Baskinsen/cardboard';

export const NPM_URL = 'https://www.npmjs.com/package/cardboard-url';

export const PIPELINE_STEPS = [
  'scene.validated',
  'signature.verified',
  'template.loaded',
  'cache.memory',
  'fonts.registered',
  'images.fetched',
  'canvas.drawn',
  'png.1200x630',
] as const;

export const HOW_IT_WORKS = [
  {
    title: 'Design it once',
    body: 'Lay out text, shapes, gradients and images on a canvas, or start from a template.',
  },
  {
    title: 'Mark what changes',
    body: 'Turn on “Changes per card” for the title, author or image that differs from page to page.',
  },
  {
    title: 'Render from a URL',
    body: 'Every page gets its own signed link. Social sites fetch the PNG straight from it.',
  },
] as const;

export const FEATURES = [
  {
    label: 'Editor',
    lead: 'Design on a real canvas.',
    body: 'Move, resize and snap layers, type straight onto the card, undo anything. What you see is the exact pixels the API returns.',
  },
  {
    label: 'Signed URLs',
    lead: 'Nobody else writes on your card.',
    body: 'Every link carries an HMAC signature made with your own key. Change one character and it stops working.',
  },
  {
    label: 'Cache',
    lead: 'Milliseconds, not seconds.',
    body: 'Each image is drawn once, then served from memory or object storage. Saving a template refreshes every link.',
  },
] as const;
