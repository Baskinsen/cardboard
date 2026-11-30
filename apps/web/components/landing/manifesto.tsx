'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Manifesto() {
  const [open, setOpen] = useState(false);
  return (
    <section aria-label="Why Cardboard" className="mx-auto flex max-w-2xl flex-col gap-5">
      <div
        id="manifesto-text"
        className={cn(
          'flex flex-col gap-5 text-xl leading-relaxed text-muted-foreground',
          !open && 'mask-fade-bottom max-h-64 overflow-hidden',
        )}
      >
        <p className="font-medium text-foreground">
          You shouldn&apos;t need a design tool for every blog post.
        </p>
        <p>
          Opening a file, duplicating last week&apos;s card, retyping the title, exporting a PNG and
          uploading it: <span className="text-foreground">every single time you publish.</span>
        </p>
        <p>Social images are part of the page. They should be generated like the rest of it.</p>
        <p>
          So design the card once. Mark the parts that change. Let each page fill them in from its
          own URL, and let the server draw the exact card you designed.
        </p>
        <p>That&apos;s Cardboard.</p>
      </div>
      {!open && (
        <Button
          variant="ghost"
          size="sm"
          className="self-start"
          aria-expanded={open}
          aria-controls="manifesto-text"
          onClick={() => setOpen(true)}
        >
          Read more
          <ChevronDown />
        </Button>
      )}
    </section>
  );
}
