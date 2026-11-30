import type { SnippetInput } from '@/types/share.types';

function escapeAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

export function metaTagsSnippet(url: string): string {
  const content = escapeAttribute(url);
  return [
    `<meta property="og:image" content="${content}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:image" content="${content}" />`,
  ].join('\n');
}

export function packageSnippet({ baseUrl, templateId, fieldKeys }: SnippetInput): string {
  const fields =
    fieldKeys.length === 0
      ? ''
      : `\n  fields: {\n${fieldKeys.map((key) => `    ${key}: '…',`).join('\n')}\n  },`;
  return [
    "import { buildCardUrl } from 'cardboard-url';",
    '',
    'const imageUrl = buildCardUrl({',
    `  baseUrl: '${baseUrl}',`,
    `  templateId: '${templateId}',`,
    `  secret: process.env.CARDBOARD_SIGNING_KEY,${fields}`,
    '});',
  ].join('\n');
}
