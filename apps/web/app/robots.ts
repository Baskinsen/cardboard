import type { MetadataRoute } from 'next';
import { getEnv } from '@/lib/env';
import { robotsRules } from '@/lib/seo/crawl.util';

export default function robots(): MetadataRoute.Robots {
  return robotsRules(getEnv().BETTER_AUTH_URL);
}
