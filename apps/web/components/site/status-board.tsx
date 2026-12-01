import type { ReactNode } from 'react';
import { CropMarks } from '@/components/brand/crop-marks';

interface StatusBoardProps {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly children: ReactNode;
}

export function StatusBoard({ code, title, description, children }: StatusBoardProps) {
  return (
    <main className="bg-dot-grid flex flex-1 items-center justify-center px-6 py-16">
      <div className="relative w-full max-w-2xl">
        <div className="relative flex flex-col items-center gap-5 rounded-[3px] border bg-board px-6 py-14 text-center shadow-[0_1px_0_var(--hairline),0_24px_48px_-24px_oklch(0_0_0/0.35)] sm:aspect-[1200/630] sm:justify-center sm:px-12 sm:py-0">
          <CropMarks />
          <p className="font-code text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            {code}
          </p>
          <h1 className="font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
            {title}
          </h1>
          <p className="max-w-md text-muted-foreground">{description}</p>
          <div className="flex flex-wrap justify-center gap-3">{children}</div>
        </div>
        <p className="absolute -bottom-6 right-0 font-code text-[10px] text-muted-foreground">
          1200 × 630
        </p>
      </div>
    </main>
  );
}
