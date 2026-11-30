import type { ReactNode } from 'react';

const HANDLES = [
  'left-0 top-0',
  'left-1/2 top-0',
  'left-full top-0',
  'left-full top-1/2',
  'left-full top-full',
  'left-1/2 top-full',
  'left-0 top-full',
  'left-0 top-1/2',
] as const;

const HANDLE_START_MS = 1000;
const HANDLE_STAGGER_MS = 45;

export function SelectionFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="relative inline-block px-1">
      {children}
      <span aria-hidden className="pointer-events-none absolute inset-0">
        <span className="selection-draw absolute inset-0 border-[1.5px] border-selection bg-selection/5" />
        <span className="selection-tag absolute -top-5 left-[-1.5px] rounded-sm bg-selection px-1 py-px font-code text-[10px] leading-none font-normal tracking-normal text-white">
          {label}
        </span>
        {HANDLES.map((position, index) => (
          <span
            key={position}
            className={`selection-handle absolute ${position} size-2 -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-selection bg-board`}
            style={{ animationDelay: `${HANDLE_START_MS + index * HANDLE_STAGGER_MS}ms` }}
          />
        ))}
        <svg viewBox="0 0 16 20" className="selection-cursor absolute size-5 text-foreground">
          <path
            d="M1 1 L1 16 L5 12 L8 19 L11 17.6 L8 11 L14 11 Z"
            fill="currentColor"
            stroke="var(--board)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  );
}
