import type { MetadataRoute } from 'next';
import { getEnv } from '@/lib/env';
import { sitemapEntries } from '@/lib/seo/crawl.util';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(getEnv().BETTER_AUTH_URL);
}
