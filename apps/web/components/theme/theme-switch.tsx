'use client';

import { toggleTheme, useTheme } from '@/hooks/use-theme';
import { cn } from '@/lib/utils';

export function ThemeSwitch({ className }: { className?: string }) {
  const theme = useTheme();
  const hydrated = theme !== null;
  const dark = theme !== 'light';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
        dark ? 'border-indigo-300/20 bg-[#2b2766]' : 'border-sky-400/40 bg-[#9fd6f6]',
        !hydrated && 'opacity-0',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'absolute top-1/2 size-5 -translate-y-1/2 overflow-hidden rounded-full transition-all duration-300 ease-out',
          dark
            ? 'left-[calc(100%-1.375rem)] bg-[#fdf1c7] shadow-[0_0_0_2px_rgb(253_241_199/0.15)]'
            : 'left-0.5 bg-[#fbbf24] shadow-[0_0_0_3px_rgb(251_191_36/0.25)]',
        )}
      >
        <span
          className={cn(
            'absolute rounded-full transition-opacity duration-300',
            dark ? 'top-1 left-1.5 size-1.5 bg-[#e8d9a0] opacity-100' : 'opacity-0',
          )}
        />
        <span
          className={cn(
            'absolute rounded-full transition-opacity duration-300',
            dark ? 'right-1 bottom-1 size-2 bg-[#e8d9a0] opacity-100' : 'opacity-0',
          )}
        />
        <span
          className={cn(
            'absolute rounded-full bg-[#fde68a] transition-opacity duration-300',
            dark ? 'opacity-0' : 'top-1 right-1 size-1.5 opacity-100',
          )}
        />
      </span>
    </button>
  );
}
