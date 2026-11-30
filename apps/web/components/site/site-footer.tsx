import Link from 'next/link';
import { CorrugatedEdge } from '@/components/brand/corrugated-edge';

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <CorrugatedEdge />
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
        <span>Cardboard: design social cards once, render them from a URL.</span>
        <nav className="flex gap-4">
          <Link href="/templates" className="hover:text-foreground">
            Templates
          </Link>
          <Link href="/docs" className="hover:text-foreground">
            Docs
          </Link>
          <a href="https://github.com/Baskinsen/cardboard" className="hover:text-foreground">
            GitHub
          </a>
          <a href="https://www.npmjs.com/package/cardboard-url" className="hover:text-foreground">
            npm
          </a>
        </nav>
      </div>
    </footer>
  );
}
