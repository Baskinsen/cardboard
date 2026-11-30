import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Eyebrow } from '@/components/landing/eyebrow';
import { FeatureGrid } from '@/components/landing/feature-grid';
import { Hero } from '@/components/landing/hero';
import { LiveDemo } from '@/components/landing/live-demo';
import { Manifesto } from '@/components/landing/manifesto';
import { OpenSource } from '@/components/landing/open-source';
import { PipelineGrid } from '@/components/landing/pipeline-grid';
import { Steps } from '@/components/landing/steps';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { DEMO_DEFAULT_FIELDS, DEMO_STARTER_ID } from '@/constants/demo.constants';
import { renderApiIsUp } from '@/lib/api-status';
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
  const [initialUrl, apiUp] = await Promise.all([
    demoCardUrl(DEMO_DEFAULT_FIELDS).catch(() => null),
    renderApiIsUp(),
  ]);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader signedIn={false} apiUp={apiUp} />
      <Hero />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-28 px-6 pb-24">
        {starter && (
          <section aria-label="Live demo" className="flex flex-col gap-6">
            <Eyebrow>Try it, no account needed</Eyebrow>
            <LiveDemo
              scene={starter.scene}
              initialFields={DEMO_DEFAULT_FIELDS}
              initialUrl={initialUrl}
            />
            <PipelineGrid />
          </section>
        )}
        <Steps />
        <FeatureGrid />
        <Manifesto />
        <OpenSource />
      </main>
      <SiteFooter />
    </div>
  );
}
