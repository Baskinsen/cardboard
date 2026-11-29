'use client';

import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

const buttonClass =
  'rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200';

export function SignInButton({ callbackURL = '/' }: { callbackURL?: string }) {
  return (
    <button
      className={buttonClass}
      onClick={() => authClient.signIn.social({ provider: 'github', callbackURL })}
    >
      Sign in with GitHub
    </button>
  );
}

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className={buttonClass}
      onClick={async () => {
        await authClient.signOut();
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
