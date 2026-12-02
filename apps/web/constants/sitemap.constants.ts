import type { MetadataRoute } from 'next';

export const PUBLIC_PAGES: ReadonlyArray<{
  readonly path: string;
  readonly changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  readonly priority: number;
}> = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  { path: '/docs', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/templates', changeFrequency: 'monthly', priority: 0.7 },
];

export const PRIVATE_PATHS: readonly string[] = ['/api/', '/dashboard', '/editor', '/uploads/'];
