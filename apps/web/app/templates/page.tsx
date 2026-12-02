import type { Metadata } from 'next';
import { StarterGallery } from '@/components/cards/starter-gallery';
import { SiteFooter } from '@/components/site/site-footer';
import { StructuredData } from '@/components/seo/structured-data';
import { SiteHeader } from '@/components/site/site-header';
import { getSession } from '@/lib/auth';
import { TEMPLATES_CRUMBS } from '@/constants/seo.constants';
import { cardMetadata } from '@/lib/card-metadata';
import { listStarters } from '@/lib/starters';

export function generateMetadata(): Promise<Metadata> {
  return cardMetadata('Cardboard templates', 'Start a social card from a ready-made design.');
}

export default async function TemplatesPage() {
  const signedIn = (await getSession()) !== null;
  return (
    <div className="flex min-h-dvh flex-col">
      <StructuredData crumbs={TEMPLATES_CRUMBS} />
      <SiteHeader signedIn={signedIn} />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Templates</h1>
          <p className="text-sm text-muted-foreground">
            Pick one to start. You can change everything in the editor.
          </p>
        </div>
        <StarterGallery starters={listStarters()} />
      </main>
      <SiteFooter />
    </div>
  );
}
