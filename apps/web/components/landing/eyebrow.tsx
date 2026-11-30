import type { ReactNode } from 'react';

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-code text-[11px] tracking-[0.2em] text-brand uppercase">
      <span aria-hidden className="h-px w-6 bg-brand/60" />
      {children}
    </p>
  );
}
