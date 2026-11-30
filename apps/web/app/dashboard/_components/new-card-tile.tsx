import { Plus } from 'lucide-react';
import Link from 'next/link';

export function NewCardTile() {
  return (
    <li className="group flex flex-col gap-2">
      <Link
        href="/editor"
        className="flex aspect-[1200/630] flex-col items-center justify-center gap-2 rounded-[3px] border-2 border-dashed border-foreground/20 text-sm text-muted-foreground transition-colors hover:border-selection hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Plus className="size-5" />
        New card
      </Link>
      <p className="text-xs text-muted-foreground">A blank board, 1200 × 630</p>
    </li>
  );
}
