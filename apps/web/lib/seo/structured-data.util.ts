import { SITE_DESCRIPTION, SITE_NAME } from '@/constants/seo.constants';
import type { BreadcrumbListNode, Crumb, StructuredData, WebSiteNode } from '@/types/seo.types';

function websiteNode(siteUrl: string): WebSiteNode {
  const url = new URL('/', siteUrl).toString();
  return {
    '@type': 'WebSite',
    '@id': `${url}#website`,
    url,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
  };
}

function breadcrumbNode(siteUrl: string, crumbs: readonly Crumb[]): BreadcrumbListNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteUrl).toString(),
    })),
  };
}

export function structuredData(siteUrl: string, crumbs: readonly Crumb[] = []): StructuredData {
  const website = websiteNode(siteUrl);
  return {
    '@context': 'https://schema.org',
    '@graph': crumbs.length > 0 ? [website, breadcrumbNode(siteUrl, crumbs)] : [website],
  };
}

export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
