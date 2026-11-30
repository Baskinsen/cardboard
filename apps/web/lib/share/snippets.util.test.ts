import { describe, expect, it } from 'vitest';
import { metaTagsSnippet, packageSnippet } from './snippets.util';

describe('metaTagsSnippet', () => {
  it('writes Open Graph and Twitter tags with an escaped URL', () => {
    const snippet = metaTagsSnippet('https://api.test/api/card/a?title=Q%26A&s=x"y');
    expect(snippet).toContain(
      '<meta property="og:image" content="https://api.test/api/card/a?title=Q%26A&amp;s=x&quot;y" />',
    );
    expect(snippet).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });
});

describe('packageSnippet', () => {
  it('lists the template fields to fill in', () => {
    const snippet = packageSnippet({
      url: '',
      baseUrl: 'https://api.test',
      templateId: 'abc',
      fieldKeys: ['title', 'author'],
    });
    expect(snippet).toContain("templateId: 'abc',");
    expect(snippet).toContain("    title: '…',\n    author: '…',");
    expect(snippet).toContain('process.env.CARDBOARD_SIGNING_KEY');
  });

  it('leaves out fields when the template has none', () => {
    expect(
      packageSnippet({ url: '', baseUrl: 'https://api.test', templateId: 'abc', fieldKeys: [] }),
    ).not.toContain('fields');
  });
});
