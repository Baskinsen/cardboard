import { PIPELINE_STEPS } from '@/constants/landing.constants';

export function PipelineGrid() {
  return (
    <ul
      aria-label="What happens when a card URL is requested"
      className="grid grid-cols-2 border-t border-l sm:grid-cols-4"
    >
      {PIPELINE_STEPS.map((step, index) => (
        <li
          key={step}
          className="flex items-center gap-2 border-r border-b px-4 py-3 font-code text-[11px] text-muted-foreground"
        >
          <span
            aria-hidden
            className="animate-status size-1.5 rounded-sm bg-brand"
            style={{ animationDelay: `${index * 0.3}s` }}
          />
          {step}
        </li>
      ))}
    </ul>
  );
}
