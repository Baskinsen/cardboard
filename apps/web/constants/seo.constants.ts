import type { Crumb } from '@/types/seo.types';

export const SITE_NAME = 'Cardboard';

export const SITE_DESCRIPTION =
  'Design your social cards once, then render any of them from a URL.';

export const HOME_CRUMB: Crumb = { name: 'Home', path: '/' };

export const DOCS_CRUMBS: readonly Crumb[] = [HOME_CRUMB, { name: 'Docs', path: '/docs' }];

export const TEMPLATES_CRUMBS: readonly Crumb[] = [
  HOME_CRUMB,
  { name: 'Templates', path: '/templates' },
];
