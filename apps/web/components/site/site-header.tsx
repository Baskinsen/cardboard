import Link from 'next/link';
import { SignInButton } from '@/app/components/auth-buttons';
import { Button } from '@/components/ui/button';

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5">
      <Link href="/" className="text-lg font-semibold tracking-tight">
        Cardboard
      </Link>
      <nav className="flex items-center gap-1 text-sm">
        <Button asChild variant="ghost" size="sm">
          <Link href="/templates">Templates</Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/docs">Docs</Link>
        </Button>
        {signedIn ? (
          <Button asChild size="sm">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        ) : (
          <SignInButton callbackURL="/dashboard" />
        )}
      </nav>
    </header>
  );
}
