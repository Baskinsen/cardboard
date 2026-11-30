export const DEMO_USER_ID = 'cardboard-demo';

export const DEMO_USER_EMAIL = 'demo@cardboard.invalid';

export const DEMO_TEMPLATE_ID = 'cardboard-demo';

export const DEMO_STARTER_ID = 'blog-post';

export const DEMO_DEFAULT_FIELDS = {
  title: 'Design your social cards once',
  author: 'Cardboard',
  date: 'Render any of them from a URL',
} as const;

export const DEMO_FIELD_MAX_LENGTH = 80;

export const DEMO_RATE_LIMIT = { limit: 30, windowMs: 60_000 } as const;
