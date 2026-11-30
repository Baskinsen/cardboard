import Link from 'next/link';
import { CropMarks } from '@/components/brand/crop-marks';
import { Ruler } from '@/components/brand/ruler';
import { SelectionFrame } from '@/components/brand/selection-frame';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="bg-dot-grid relative isolate overflow-hidden border-b">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_45%,var(--background),transparent)]"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 pt-14 pb-16 sm:pt-20">
        <div className="grid w-full max-w-5xl grid-cols-[auto_1fr]">
          <span aria-hidden className="hidden size-7 sm:block" />
          <Ruler orientation="horizontal" length={1200} step={100} className="hidden sm:block" />
          <Ruler orientation="vertical" length={630} step={90} className="hidden sm:block" />
          <div className="relative col-span-2 sm:col-span-1">
            <div className="relative flex flex-col items-center justify-center gap-6 rounded-[3px] border bg-board px-6 py-14 text-center shadow-[0_1px_0_var(--hairline),0_24px_48px_-24px_oklch(0_0_0/0.35)] sm:aspect-[1200/630] sm:px-14 sm:py-0">
              <CropMarks />
              <p className="font-code text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                Untitled card
              </p>
              <h1 className="max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl">
                <span className="text-muted-foreground">Design your social cards once,</span> then
                render any of them from a <SelectionFrame label="Title">URL.</SelectionFrame>
              </h1>
            </div>
            <p className="absolute -bottom-6 right-0 font-code text-[10px] text-muted-foreground">
              1200 × 630
            </p>
          </div>
        </div>
        <p className="max-w-2xl text-center text-lg text-muted-foreground">
          Cardboard is a blank board for Open Graph and Twitter images. Design a card once, then let
          every blog post, docs page and launch render its own from a URL.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/editor">Start with a blank card</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/templates">Browse templates</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
