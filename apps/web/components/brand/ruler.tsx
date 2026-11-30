import { cn } from '@/lib/utils';

interface RulerProps {
  readonly orientation: 'horizontal' | 'vertical';
  readonly length: number;
  readonly step: number;
  readonly className?: string;
}

export function Ruler({ orientation, length, step, className }: RulerProps) {
  const marks = Array.from({ length: Math.floor(length / step) + 1 }, (_, index) => index * step);
  const horizontal = orientation === 'horizontal';
  return (
    <div
      aria-hidden
      className={cn(
        'relative font-code text-[9px] text-muted-foreground/70 select-none',
        horizontal ? 'h-5 border-b border-foreground/10' : 'w-7 border-r border-foreground/10',
        className,
      )}
      style={{
        backgroundImage: `repeating-linear-gradient(${horizontal ? 'to right' : 'to bottom'}, var(--dot) 0 1px, transparent 1px calc(100% / ${(length / step) * 4}))`,
        backgroundSize: horizontal ? '100% 30%' : '30% 100%',
        backgroundPosition: horizontal ? 'bottom' : 'right',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {marks.map((mark) => {
        const offset = `${(mark / length) * 100}%`;
        return (
          <span
            key={mark}
            className={cn('absolute', horizontal ? 'top-0.5' : 'left-0.5')}
            style={
              horizontal
                ? {
                    left: offset,
                    transform: mark === length ? 'translateX(-100%)' : 'translateX(2px)',
                  }
                : {
                    top: offset,
                    transform: mark === length ? 'translateY(-100%)' : 'translateY(1px)',
                  }
            }
          >
            {mark}
          </span>
        );
      })}
    </div>
  );
}
