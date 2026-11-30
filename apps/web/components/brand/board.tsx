import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BoardProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly spec?: string;
}

export function Board({ children, className, spec = '1200 × 630' }: BoardProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="overflow-hidden rounded-[3px] border bg-board shadow-[0_1px_0_var(--hairline),0_14px_28px_-18px_oklch(0_0_0/0.45)] transition-transform group-hover:-translate-y-0.5">
        {children}
      </div>
      <span className="self-end font-code text-[10px] text-muted-foreground">{spec}</span>
    </div>
  );
}
