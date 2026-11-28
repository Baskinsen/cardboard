import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { SignInButton, SignOutButton } from './components/auth-buttons';

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Cardboard</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Design your social cards once, then render any of them from a URL.
      </p>
      {session ? (
        <div className="flex items-center gap-4">
          <p data-testid="signed-in-as">Signed in as {session.user.name}</p>
          <SignOutButton />
        </div>
      ) : (
        <div>
          <SignInButton />
        </div>
      )}
    </main>
  );
}
