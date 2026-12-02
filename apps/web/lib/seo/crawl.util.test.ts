import { describe, expect, it } from 'vitest';
import { robotsRules, sitemapEntries } from './crawl.util';

const SITE = 'https://cardboard.ayooluwa.me';

describe('sitemapEntries', () => {
  it('lists the public pages with absolute links', () => {
    expect(sitemapEntries(SITE).map((entry) => entry.url)).toEqual([
      'https://cardboard.ayooluwa.me/',
      'https://cardboard.ayooluwa.me/docs',
      'https://cardboard.ayooluwa.me/templates',
    ]);
  });
});

describe('robotsRules', () => {
  it('points crawlers at the sitemap and keeps them out of private pages', () => {
    expect(robotsRules(SITE)).toEqual({
      rules: {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard', '/editor', '/uploads/'],
      },
      sitemap: 'https://cardboard.ayooluwa.me/sitemap.xml',
    });
  });
});
