import { cn } from '@/lib/utils';

export function ApiStatusPill({ up }: { up: boolean }) {
  return (
    <span className="hidden items-center gap-2 rounded-full border px-3 py-1 font-code text-[11px] text-muted-foreground sm:inline-flex">
      <span
        aria-hidden
        className={cn(
          'size-1.5 rounded-full',
          up ? 'animate-status bg-emerald-400' : 'bg-muted-foreground',
        )}
      />
      {up ? 'render api live' : 'render api unreachable'}
    </span>
  );
}
