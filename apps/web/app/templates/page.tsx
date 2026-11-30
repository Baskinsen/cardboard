import type { Metadata } from 'next';
import Link from 'next/link';
import { StarterGallery } from '@/components/cards/starter-gallery';
import { listStarters } from '@/lib/starters';

export const metadata: Metadata = { title: 'Templates · Cardboard' };

export default function TemplatesPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10">
      <header className="flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold">
          Cardboard
        </Link>
      </header>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Templates</h1>
        <p className="text-sm text-muted-foreground">
          Pick one to start. You can change everything in the editor.
        </p>
      </div>
      <StarterGallery starters={listStarters()} />
    </div>
  );
}
