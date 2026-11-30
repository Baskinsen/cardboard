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

export function SelectionFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="relative inline-block px-1">
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 border-[1.5px] border-selection"
      >
        <span className="absolute -top-5 left-[-1.5px] rounded-sm bg-selection px-1 py-px font-code text-[10px] leading-none font-normal tracking-normal text-white">
          {label}
        </span>
        {HANDLES.map((position) => (
          <span
            key={position}
            className={`absolute ${position} size-2 -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-selection bg-board`}
          />
        ))}
      </span>
    </span>
  );
}
