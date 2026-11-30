import { useId } from 'react';
import { cn } from '@/lib/utils';

export function CorrugatedEdge({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      className={cn('block h-3.5 w-full text-foreground/15', className)}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="16" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M0 11 C4 11 4 3 8 3 C12 3 12 11 16 11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <line x1="0" y1="1" x2="100%" y2="1" stroke="currentColor" strokeWidth="1" />
      <rect x="0" y="0" width="100%" height="14" fill={`url(#${id})`} />
      <line x1="0" y1="13" x2="100%" y2="13" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
