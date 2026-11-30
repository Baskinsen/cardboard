'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';

export function SignInButton({ callbackURL = '/' }: { callbackURL?: string }) {
  return (
    <Button size="sm" onClick={() => authClient.signIn.social({ provider: 'github', callbackURL })}>
      <span className="sm:hidden">Sign in</span>
      <span className="hidden sm:inline">Sign in with GitHub</span>
    </Button>
  );
}

export function SignOutButton() {
  const router = useRouter();
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        await authClient.signOut();
        router.refresh();
      }}
    >
      Sign out
    </Button>
  );
}
