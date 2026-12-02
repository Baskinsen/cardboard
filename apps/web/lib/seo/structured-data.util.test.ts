import { describe, expect, it } from 'vitest';
import { DOCS_CRUMBS } from '@/constants/seo.constants';
import { jsonLd, structuredData } from './structured-data.util';

const SITE = 'https://cardboard.ayooluwa.me';

describe('structuredData', () => {
  it('describes only the website on the home page', () => {
    expect(structuredData(SITE)['@graph']).toEqual([
      {
        '@type': 'WebSite',
        '@id': 'https://cardboard.ayooluwa.me/#website',
        url: 'https://cardboard.ayooluwa.me/',
        name: 'Cardboard',
        description: 'Design your social cards once, then render any of them from a URL.',
      },
    ]);
  });

  it('adds a breadcrumb list numbered from 1 with absolute links', () => {
    const [, breadcrumbs] = structuredData(SITE, DOCS_CRUMBS)['@graph'];

    expect(breadcrumbs).toEqual({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cardboard.ayooluwa.me/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Docs',
          item: 'https://cardboard.ayooluwa.me/docs',
        },
      ],
    });
  });

  it('ignores a path or trailing slash on the site URL', () => {
    const [website] = structuredData('https://cardboard.ayooluwa.me/app/')['@graph'];

    expect(website?.['@type'] === 'WebSite' && website.url).toBe('https://cardboard.ayooluwa.me/');
  });
});

describe('jsonLd', () => {
  it('escapes < so a value cannot close the script tag', () => {
    expect(jsonLd({ name: '</script><script>alert(1)</script>' })).not.toContain('</script>');
  });
});
