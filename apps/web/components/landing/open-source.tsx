import { Package } from 'lucide-react';
import { GithubMark } from '@/components/icons/github-mark';
import { Button } from '@/components/ui/button';
import { GITHUB_URL, NPM_URL } from '@/constants/landing.constants';
import { Eyebrow } from './eyebrow';

export function OpenSource() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl border">
      <div aria-hidden className="bg-hairline-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_0%,oklch(0.72_0.16_292/0.18),transparent_70%)]"
      />
      <div className="flex flex-col items-center gap-6 px-6 py-20 text-center">
        <Eyebrow>Built in the open</Eyebrow>
        <h2 className="max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">
          Read it. Run it. Render with it.
        </h2>
        <p className="max-w-xl text-muted-foreground">
          The editor, the render API and the URL package are all in one repository, with a learning
          log for every milestone.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={GITHUB_URL}>
              <GithubMark />
              View on GitHub
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={NPM_URL}>
              <Package />
              cardboard-url on npm
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
