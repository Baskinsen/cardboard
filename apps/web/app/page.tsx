import { headers } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/auth';
import { SignInButton } from './components/auth-buttons';

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect('/dashboard');

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Cardboard</h1>
      <p className="text-lg text-muted-foreground">
        Design your social cards once, then render any of them from a URL.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <SignInButton callbackURL="/dashboard" />
        <Button asChild variant="outline" size="sm">
          <Link href="/templates">Browse templates</Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/editor">Try the editor</Link>
        </Button>
      </div>
    </main>
  );
}
