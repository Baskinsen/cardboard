import type { MetadataRoute } from 'next';
import { PRIVATE_PATHS, PUBLIC_PAGES } from '@/constants/sitemap.constants';

export function sitemapEntries(siteUrl: string): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map(({ path, changeFrequency, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency,
    priority,
  }));
}

export function robotsRules(siteUrl: string): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: [...PRIVATE_PATHS] },
    sitemap: new URL('/sitemap.xml', siteUrl).toString(),
  };
}
