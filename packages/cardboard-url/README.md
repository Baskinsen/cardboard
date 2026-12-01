# cardboard-url

Build signed image URLs for [Cardboard](https://github.com/Baskinsen/cardboard) social cards.
Design a card once in Cardboard, then give every page its own Open Graph / Twitter image by
filling in the card's fields from your code.

```bash
npm install cardboard-url
# or
pnpm add cardboard-url
# or
yarn add cardboard-url
# or
bun add cardboard-url
```

## Usage

Run this on your **server** (it uses your signing key, which must stay secret).

```ts
import { buildCardUrl } from 'cardboard-url';

const imageUrl = buildCardUrl({
  baseUrl: 'https://api.your-cardboard-host.com',
  templateId: 'your-template-id',
  secret: process.env.CARDBOARD_SIGNING_KEY,
  fields: { title: post.title, author: post.author },
});
```

Then use `imageUrl` as the page's social image:

```html
<meta property="og:image" content="https://api…/api/card/…?title=…&s=…" />
<meta name="twitter:card" content="summary_large_image" />
```

### Next.js (App Router)

```ts
import { buildCardUrl } from 'cardboard-url';
import type { Metadata } from 'next';

export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  const image = buildCardUrl({
    baseUrl: process.env.CARDBOARD_API_URL!,
    templateId: process.env.CARDBOARD_TEMPLATE_ID!,
    secret: process.env.CARDBOARD_SIGNING_KEY,
    fields: { title: post.title },
  });
  return { openGraph: { images: [{ url: image, width: 1200, height: 630 }] } };
}
```

## Where the values come from

- **Template id, base URL and field names**: open the card in the Cardboard editor and click
  **Share → In your code**.
- **Signing key**: your Cardboard dashboard → **Signing key**. Store it as an environment
  variable such as `CARDBOARD_SIGNING_KEY`. Regenerating it invalidates every link signed with
  the old key.

## API

### `buildCardUrl({ baseUrl, templateId, secret, fields? }): string`

Returns `<baseUrl>/api/card/<templateId>?<fields>&s=<signature>`. Fields are sorted, so the same
values always give the same URL (and the same cached image). Throws `MissingSigningKeyError` if
`secret` is empty.

### `cardSignature(secret, templateId, fields): string`

The HMAC-SHA256 signature (base64url) used in `s`.

### `verifyCardSignature(secret, templateId, fields, signature): boolean`

Checks a signature in constant time.

Requires Node.js 18 or later (it uses `node:crypto`).

## License

MIT
