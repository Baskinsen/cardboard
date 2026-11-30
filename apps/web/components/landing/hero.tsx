import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_0%,oklch(0.72_0.16_292/0.22),transparent_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[conic-gradient(from_200deg_at_50%_-10%,transparent_0deg,oklch(1_0_0/0.07)_18deg,transparent_36deg)]"
        />
        <div aria-hidden className="bg-grain absolute inset-0 -z-10 opacity-40 mix-blend-overlay" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 pt-20 pb-16 text-center sm:pt-28">
        <h1 className="max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">
          <span className="text-muted-foreground">Design your social cards once,</span> then render
          any of them from a{' '}
          <span className="relative inline-block">
            URL.
            <span
              aria-hidden
              className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-brand/0 via-brand to-brand"
            />
            <span
              aria-hidden
              className="absolute -right-1.5 -bottom-[11px] size-2.5 rounded-full bg-brand"
            />
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Cardboard is for developers and writers who need Open Graph and Twitter images for every
          blog post, docs page and launch, without opening a design tool each time.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/editor">Try the editor</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/templates">Browse templates</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
