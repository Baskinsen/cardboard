import { Plus } from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/auth';
import { listTemplates } from '@/lib/templates';
import { SignInButton, SignOutButton } from './components/auth-buttons';

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  const templates = session ? await listTemplates(session.user.id) : [];

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Cardboard</h1>
      <p className="text-lg text-muted-foreground">
        Design your social cards once, then render any of them from a URL.
      </p>
      {session ? (
        <>
          <div className="flex items-center gap-4">
            <p data-testid="signed-in-as" className="text-sm">
              Signed in as {session.user.name}
            </p>
            <SignOutButton />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Your cards</h2>
              <Button asChild size="sm">
                <Link href="/editor">
                  <Plus />
                  New card
                </Link>
              </Button>
            </div>
            {templates.length === 0 ? (
              <p className="text-sm text-muted-foreground">No cards yet.</p>
            ) : (
              <ul className="divide-y rounded-lg border">
                {templates.map((template) => (
                  <li key={template.id}>
                    <Link
                      href={`/editor/${template.id}`}
                      className="flex justify-between px-4 py-3 transition-colors hover:bg-accent"
                    >
                      <span>{template.name}</span>
                      <span className="text-sm text-muted-foreground">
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
        <div className="flex items-center gap-3">
          <SignInButton />
          <Button asChild variant="ghost" size="sm">
            <Link href="/editor">Try the editor</Link>
          </Button>
        </div>
      )}
    </main>
  );
}
