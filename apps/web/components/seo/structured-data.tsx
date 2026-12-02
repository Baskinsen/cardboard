import { getEnv } from '@/lib/env';
import { jsonLd, structuredData } from '@/lib/seo/structured-data.util';
import type { Crumb } from '@/types/seo.types';

export function StructuredData({ crumbs }: { crumbs?: readonly Crumb[] }) {
  const data = structuredData(getEnv().BETTER_AUTH_URL, crumbs);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
