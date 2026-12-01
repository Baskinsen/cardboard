import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { StatusBoard } from '@/components/site/status-board';
import { Button } from '@/components/ui/button';
import { getSession } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Page not found · Cardboard',
};

export default async function NotFound() {
  const signedIn = (await getSession()) !== null;
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader signedIn={signedIn} />
      <StatusBoard
        code="404 · Not found"
        title="Nothing on this board"
        description="The page you were looking for doesn’t exist, or it was moved."
      >
        <Button asChild>
          <Link href="/">Go home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/docs">Read the docs</Link>
        </Button>
      </StatusBoard>
      <SiteFooter />
    </div>
  );
}
