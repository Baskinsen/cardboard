'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { THEME_INIT_SCRIPT } from '@/constants/theme.constants';
import { StatusBoard } from '@/components/site/status-board';
import { Button } from '@/components/ui/button';
import './globals.css';

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <title>Something went wrong · Cardboard</title>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <StatusBoard
          code="500 · Error"
          title="Cardboard hit a snag"
          description="Something went wrong on our side. Try again, and if it keeps happening, come back in a minute."
        >
          <Button onClick={retry}>Try again</Button>
          <Button asChild variant="outline">
            <Link href="/">Go home</Link>
          </Button>
        </StatusBoard>
      </body>
    </html>
  );
}
