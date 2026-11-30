import { parseScene } from '@cardboard/scene/parse';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { SignOutButton } from '@/app/components/auth-buttons';
import { ThemeSwitch } from '@/components/theme/theme-switch';
import { StarterGallery } from '@/components/cards/starter-gallery';
import { getSession } from '@/lib/auth';
import { listStarters } from '@/lib/starters';
import { listTemplates } from '@/lib/templates';
import type { TemplateCardData } from '@/types/template.types';
import { SigningKeyPanel } from './_components/signing-key-panel';
import { NewCardTile } from './_components/new-card-tile';
import { TemplateCard } from './_components/template-card';

function toCardData(template: Awaited<ReturnType<typeof listTemplates>>[number]): TemplateCardData {
  try {
    return { ...template, scene: parseScene(template.scene) };
  } catch {
    return { ...template, scene: null };
  }
}

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect('/');

  const templates = (await listTemplates(session.user.id)).map(toCardData);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-10">
      <header className="flex items-center justify-between gap-4">
        <Link href="/dashboard" className="font-display text-lg tracking-tight">
          Cardboard
        </Link>
        <div className="flex items-center gap-3">
          <ThemeSwitch />
          <span className="text-sm text-muted-foreground">{session.user.name}</span>
          <SignOutButton />
        </div>
      </header>

      <section aria-labelledby="your-cards" className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between gap-4">
          <h1 id="your-cards" className="font-display text-3xl tracking-tight">
            Your cards
          </h1>
          {templates.length === 0 && (
            <p className="text-sm text-muted-foreground">
              A blank board. Start anywhere, or pick a template below.
            </p>
          )}
        </div>
        <ul className="bg-dot-grid -mx-4 grid gap-8 rounded-xl p-4 sm:grid-cols-2 lg:grid-cols-3">
          <NewCardTile />
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="starters" className="flex flex-col gap-6">
        <h2 id="starters" className="font-display text-2xl tracking-tight">
          Start from a template
        </h2>
        <StarterGallery starters={listStarters()} />
      </section>

      <SigningKeyPanel />
    </div>
  );
}
