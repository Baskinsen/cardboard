import { parseScene } from '@cardboard/scene/parse';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { SignOutButton } from '@/app/components/auth-buttons';
import { ThemeSwitch } from '@/components/theme/theme-switch';
import { StarterGallery } from '@/components/cards/starter-gallery';
import { Button } from '@/components/ui/button';
import { getSession } from '@/lib/auth';
import { listStarters } from '@/lib/starters';
import { listTemplates } from '@/lib/templates';
import type { TemplateCardData } from '@/types/template.types';
import { SigningKeyPanel } from './_components/signing-key-panel';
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
        <Link href="/dashboard" className="text-lg font-semibold">
          Cardboard
        </Link>
        <div className="flex items-center gap-3">
          <ThemeSwitch />
          <span className="text-sm text-muted-foreground">{session.user.name}</span>
          <SignOutButton />
        </div>
      </header>

      <section aria-labelledby="your-cards" className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 id="your-cards" className="text-2xl font-semibold tracking-tight">
            Your cards
          </h1>
          <Button asChild size="sm">
            <Link href="/editor">
              <Plus />
              New card
            </Link>
          </Button>
        </div>
        {templates.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No cards yet. Start from a template below, or create a blank one.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="starters" className="flex flex-col gap-6">
        <h2 id="starters" className="text-xl font-semibold tracking-tight">
          Start from a template
        </h2>
        <StarterGallery starters={listStarters()} />
      </section>

      <SigningKeyPanel />
    </div>
  );
}
