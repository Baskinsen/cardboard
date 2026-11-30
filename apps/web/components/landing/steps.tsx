import { HOW_IT_WORKS } from '@/constants/landing.constants';
import { Eyebrow } from './eyebrow';

export function Steps() {
  return (
    <section aria-labelledby="how" className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
      <div className="flex flex-col gap-5">
        <Eyebrow>01 / How it works</Eyebrow>
        <h2 id="how" className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          Design once.
          <br />
          <span className="font-accent font-normal text-brand">Render forever.</span>
        </h2>
        <p className="max-w-md text-muted-foreground">
          A card is a template with a few fields. Each page fills them in through its URL, and the
          image is ready before anyone shares the link.
        </p>
      </div>
      <ol className="divide-y rounded-xl border">
        {HOW_IT_WORKS.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 p-6">
            <span className="font-code text-xs text-muted-foreground">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg font-medium">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
