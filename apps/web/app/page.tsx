import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CorrugatedEdge } from '@/components/brand/corrugated-edge';
import { FeatureGrid } from '@/components/landing/feature-grid';
import { Hero } from '@/components/landing/hero';
import { LiveDemo } from '@/components/landing/live-demo';
import { Manifesto } from '@/components/landing/manifesto';
import { OpenSource } from '@/components/landing/open-source';
import { Steps } from '@/components/landing/steps';
import { SiteFooter } from '@/components/site/site-footer';
import { StructuredData } from '@/components/seo/structured-data';
import { SiteHeader } from '@/components/site/site-header';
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

export default async function Home() {
  if (await getSession()) redirect('/dashboard');

  const starter = findStarter(DEMO_STARTER_ID);
  const initialUrl = await demoCardUrl(DEMO_DEFAULT_FIELDS).catch(() => null);

  return (
    <div className="flex min-h-dvh flex-col">
      <StructuredData />
      <SiteHeader signedIn={false} />
      <Hero />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-6 pt-20 pb-24">
        {starter && (
          <section aria-labelledby="demo" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="demo" className="font-display text-3xl tracking-tight">
                Try it, no account needed
              </h2>
              <p className="text-muted-foreground">
                Change the fields. The preview redraws as you type, and the API renders the same
                card from its URL.
              </p>
            </div>
            <LiveDemo
              scene={starter.scene}
              initialFields={DEMO_DEFAULT_FIELDS}
              initialUrl={initialUrl}
            />
          </section>
        )}
        <CorrugatedEdge />
        <Steps />
        <CorrugatedEdge />
        <FeatureGrid />
        <CorrugatedEdge />
        <Manifesto />
        <OpenSource />
      </main>
      <SiteFooter />
    </div>
  );
}
