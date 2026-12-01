'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { StatusBoard } from '@/components/site/status-board';
import { Button } from '@/components/ui/button';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col">
      <StatusBoard
        code="500 · Error"
        title="This card didn’t render"
        description="Something went wrong on our side. Try again, and if it keeps happening, come back in a minute."
      >
        <Button onClick={retry}>Try again</Button>
        <Button asChild variant="outline">
          <Link href="/">Go home</Link>
        </Button>
      </StatusBoard>
    </div>
  );
}
