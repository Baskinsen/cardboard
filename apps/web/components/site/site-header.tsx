import Link from 'next/link';
import { SignInButton } from '@/app/components/auth-buttons';
import { ApiStatusPill } from '@/components/landing/api-status-pill';
import { ThemeSwitch } from '@/components/theme/theme-switch';
import { Button } from '@/components/ui/button';

export function SiteHeader({ signedIn, apiUp }: { signedIn: boolean; apiUp?: boolean }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5">
      <div className="flex items-center gap-4">
        <Link href="/" className="font-display text-lg tracking-tight">
          Cardboard
        </Link>
        {apiUp !== undefined && <ApiStatusPill up={apiUp} />}
      </div>
      <nav className="flex items-center gap-1 text-sm">
        <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
          <Link href="/templates">Templates</Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/docs">Docs</Link>
        </Button>
        <ThemeSwitch className="mx-2" />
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
