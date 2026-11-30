import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { getSession } from '@/lib/auth';
import { cardMetadata } from '@/lib/card-metadata';

export function generateMetadata(): Promise<Metadata> {
  return cardMetadata(
    'Cardboard docs',
    'Card URLs, fields, signing keys, the cardboard-url package, signing in any language and caching.',
  );
}

const SECTIONS = [
  ['quick-start', 'Quick start'],
  ['urls', 'Card URLs'],
  ['fields', 'Fields'],
  ['signing', 'Signing keys'],
  ['package', 'cardboard-url'],
  ['without-package', 'Without the package'],
  ['meta', 'Meta tags'],
  ['caching', 'Caching'],
  ['images', 'Images'],
  ['errors', 'Errors and limits'],
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-8 flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 font-mono text-sm leading-relaxed">
      {children}
    </pre>
  );
}

export default async function DocsPage() {
  const signedIn = (await getSession()) !== null;
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader signedIn={signedIn} />
      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-6 py-10 lg:grid-cols-[12rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-8 flex flex-col gap-2 text-sm text-muted-foreground">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-foreground">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="flex max-w-3xl flex-col gap-12 [&_p]:text-muted-foreground [&_li]:text-muted-foreground">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Docs</h1>
            <p className="mt-2">
              Cardboard turns a card you design once into an image URL per page. Social sites fetch
              the PNG from that URL when someone shares the page.
            </p>
          </div>

          <Section id="quick-start" title="Quick start">
            <ol className="list-decimal space-y-1 pl-5">
              <li>Sign in and create a card, or start from a template.</li>
              <li>
                Select the text or image that changes per page and turn on “Changes per card”.
              </li>
              <li>Save, then open Share to copy a link, the meta tags, or a code example.</li>
              <li>For links built in your own code, copy your signing key from the dashboard.</li>
            </ol>
          </Section>

          <Section id="urls" title="Card URLs">
            <p>Every card URL has the same shape:</p>
            <Code>{`https://api.cardboard.ayooluwa.me/api/card/<template-id>?<field>=<value>&s=<signature>`}</Code>
            <ul className="list-disc space-y-1 pl-5">
              <li>The template id comes from the editor (Share → In your code).</li>
              <li>
                Fields are URL-encoded and sorted by name; the same values always give the same URL.
              </li>
              <li>
                <code>s</code> is the signature. It is required and covers the template id and every
                field.
              </li>
              <li>The response is a 1200×630 PNG.</li>
            </ul>
          </Section>

          <Section id="fields" title="Fields">
            <p>
              A field is a text or image layer with “Changes per card” turned on. Its field name is
              the URL parameter. Leave a field out and the card shows what was typed in the editor.
              Image fields take an <code>https://</code> link to a PNG, JPEG, WebP or GIF.
            </p>
          </Section>

          <Section id="signing" title="Signing keys">
            <p>
              Links are signed so nobody can put their own words on your design. Your signing key is
              in the dashboard. Keep it on your server, as an environment variable such as{' '}
              <code>CARDBOARD_SIGNING_KEY</code>; never ship it to the browser. Regenerating the key
              invalidates every link signed with the old one.
            </p>
          </Section>

          <Section id="package" title="cardboard-url">
            <Code>{`npm install cardboard-url`}</Code>
            <Code>{`import { buildCardUrl } from 'cardboard-url';

const image = buildCardUrl({
  baseUrl: 'https://api.cardboard.ayooluwa.me',
  templateId: 'your-template-id',
  secret: process.env.CARDBOARD_SIGNING_KEY,
  fields: { title: post.title },
});`}</Code>
            <p>
              It runs on Node.js 18 or later and throws a clear error if the key is missing. Next.js
              users can return the URL from <code>generateMetadata</code> as an Open Graph image.
            </p>
          </Section>

          <Section id="without-package" title="Without the package">
            <p>
              The package is optional. Every link needs its signature, but there are three ways to
              get one.
            </p>
            <h3 className="font-medium">Copy the link from the editor</h3>
            <p>
              Fill in the fields in the editor, open Share and copy the image link. It comes signed,
              so it can go straight into a page&apos;s <code>og:image</code> tag. This suits pages
              whose text rarely changes, like a home, about or landing page.
            </p>
            <h3 className="font-medium">Sign links in any language</h3>
            <p>
              The signature is an HMAC-SHA256 of the template id, a line break, and the fields
              sorted by name, URL-encoded and joined as <code>key=value&amp;key=value</code>. It is
              made with your signing key, encoded as base64url without padding, and added as{' '}
              <code>s</code>. For example, in Python:
            </p>
            <Code>{`import base64, hashlib, hmac
from urllib.parse import quote

def card_url(template_id: str, fields: dict[str, str], secret: str) -> str:
    enc = lambda v: quote(v, safe="-_.!~*'()")
    query = "&".join(f"{enc(k)}={enc(fields[k])}" for k in sorted(fields))
    digest = hmac.new(secret.encode(), f"{template_id}\\n{query}".encode(), hashlib.sha256).digest()
    sig = base64.urlsafe_b64encode(digest).rstrip(b"=").decode()
    return f"https://api.cardboard.ayooluwa.me/api/card/{template_id}?{query}&s={sig}"`}</Code>
            <p>
              PHP, Ruby, Go and others work the same way with their built-in HMAC. The one detail to
              match is the URL-encoding: it must match JavaScript&apos;s{' '}
              <code>encodeURIComponent</code>, which leaves letters, digits and{' '}
              <code>- _ . ! ~ * &apos; ( )</code> as they are and encodes everything else, spaces as{' '}
              <code>%20</code>.
            </p>
            <h3 className="font-medium">Cards without fields</h3>
            <p>
              If a template has no fields, its link signs only the template id. Copy it once from
              the editor and reuse it everywhere.
            </p>
          </Section>

          <Section id="meta" title="Meta tags">
            <Code>{`<meta property="og:image" content="IMAGE_URL" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="IMAGE_URL" />`}</Code>
            <p>
              In HTML, write <code>&amp;</code> as <code>&amp;amp;</code> inside the attribute. The
              Share dialog does this for you.
            </p>
          </Section>

          <Section id="caching" title="Caching">
            <p>
              Each image is rendered once and cached by template, template version and field values.
              Repeat requests come from memory or storage in milliseconds. Saving the template
              starts a new version, so links show the new design without changing. Responses are
              cacheable for an hour by browsers and a day by CDNs.
            </p>
          </Section>

          <Section id="images" title="Images">
            <p>
              Uploaded images are stored privately. Image links passed as field values must be
              public <code>https://</code> URLs without a custom port, at most 5 MB, and respond
              within 3 seconds. Links to private or internal addresses are refused.
            </p>
          </Section>

          <Section id="errors" title="Errors and limits">
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <code>403</code>: missing or wrong signature (edited link, or an old signing key).
              </li>
              <li>
                <code>404</code>: the template doesn&apos;t exist.
              </li>
              <li>
                <code>400</code>: a field is longer than 500 characters, or there are more than 30.
              </li>
              <li>
                <code>422</code>: an image link was refused; the response says why.
              </li>
              <li>
                <code>429</code>: too many requests from one address in a minute.
              </li>
            </ul>
          </Section>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
