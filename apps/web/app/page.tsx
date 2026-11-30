import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LiveDemo } from '@/components/landing/live-demo';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { Button } from '@/components/ui/button';
import { DEMO_DEFAULT_FIELDS, DEMO_STARTER_ID } from '@/constants/demo.constants';
import { getSession } from '@/lib/auth';
import { cardMetadata } from '@/lib/card-metadata';
import { demoCardUrl } from '@/lib/demo';
import { findStarter } from '@/lib/starters';

const TITLE = 'Cardboard: social cards from a URL';
const DESCRIPTION =
  'Design an Open Graph image once, then render a version for every page from a URL.';

export function generateMetadata(): Promise<Metadata> {
  return cardMetadata(TITLE, DESCRIPTION);
}

const STEPS = [
  {
    title: 'Design it once',
    body: 'Lay out text, shapes and images in the editor, or start from a template.',
  },
  {
    title: 'Mark what changes',
    body: 'Turn on “Changes per card” for the title, author or image that differs per page.',
  },
  {
    title: 'Render from a URL',
    body: 'Each page gets its own signed link. Social sites fetch the PNG straight from it.',
  },
] as const;

export default async function Home() {
  if (await getSession()) redirect('/dashboard');

  const starter = findStarter(DEMO_STARTER_ID);
  const initialUrl = await demoCardUrl(DEMO_DEFAULT_FIELDS).catch(() => null);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader signedIn={false} />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-6 pt-10 pb-20">
        <section className="flex max-w-3xl flex-col gap-6">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Design your social cards once, then render any of them from a URL.
          </h1>
          <p className="text-lg text-muted-foreground">
            Cardboard is for developers and writers who need Open Graph and Twitter images for every
            blog post, docs page and launch, without opening a design tool each time.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/editor">Try the editor</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/templates">Browse templates</Link>
            </Button>
          </div>
        </section>

        {starter && (
          <section aria-labelledby="demo" className="flex flex-col gap-6">
            <div>
              <h2 id="demo" className="text-2xl font-semibold tracking-tight">
                Try it, no account needed
              </h2>
              <p className="text-muted-foreground">
                Change the text. The card on the right comes from the real render API.
              </p>
            </div>
            <LiveDemo
              scene={starter.scene}
              initialFields={DEMO_DEFAULT_FIELDS}
              initialUrl={initialUrl}
            />
          </section>
        )}

        <section aria-labelledby="how" className="flex flex-col gap-6">
          <h2 id="how" className="text-2xl font-semibold tracking-tight">
            How it works
          </h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-2 rounded-lg border p-5">
                <span className="text-sm text-muted-foreground">Step {index + 1}</span>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="developers" className="flex flex-col gap-4">
          <h2 id="developers" className="text-2xl font-semibold tracking-tight">
            For developers
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Build a signed link per page with the <code>cardboard-url</code> package, then use it as
            the page&apos;s <code>og:image</code>. Links are cached, so popular cards come back in
            milliseconds.
          </p>
          <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 font-mono text-sm leading-relaxed">
            {`import { buildCardUrl } from 'cardboard-url';

const image = buildCardUrl({
  baseUrl: process.env.CARDBOARD_API_URL,
  templateId: 'your-template-id',
  secret: process.env.CARDBOARD_SIGNING_KEY,
  fields: { title: post.title, author: post.author },
});`}
          </pre>
          <Button asChild variant="outline" className="self-start">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
