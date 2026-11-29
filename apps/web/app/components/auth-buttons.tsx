'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';

export function SignInButton({ callbackURL = '/' }: { callbackURL?: string }) {
  return (
    <Button size="sm" onClick={() => authClient.signIn.social({ provider: 'github', callbackURL })}>
      Sign in with GitHub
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
