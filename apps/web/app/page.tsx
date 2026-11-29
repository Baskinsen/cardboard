import { headers } from 'next/headers';
import Link from 'next/link';
import { auth } from '@/lib/auth';
import { listTemplates } from '@/lib/templates';
import { SignInButton, SignOutButton } from './components/auth-buttons';

const linkClass =
  'rounded-full bg-sky-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-500';

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  const templates = session ? await listTemplates(session.user.id) : [];

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Cardboard</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Design your social cards once, then render any of them from a URL.
      </p>
      {session ? (
        <>
          <div className="flex items-center gap-4">
            <p data-testid="signed-in-as">Signed in as {session.user.name}</p>
            <SignOutButton />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Your cards</h2>
              <Link href="/editor" className={linkClass}>
                New card
              </Link>
            </div>
            {templates.length === 0 ? (
              <p className="text-sm text-zinc-500">No cards yet.</p>
            ) : (
              <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {templates.map((template) => (
                  <li key={template.id}>
                    <Link
                      href={`/editor/${template.id}`}
                      className="flex justify-between py-3 hover:text-sky-500"
                    >
                      <span>{template.name}</span>
                      <span className="text-sm text-zinc-500">
                        {template.updatedAt.toLocaleDateString('en-GB')}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      ) : (
        <div className="flex items-center gap-4">
          <SignInButton />
          <Link href="/editor" className="text-sm underline underline-offset-4">
            Try the editor
          </Link>
        </div>
      )}
    </main>
  );
}
