import { DatabaseZap, Lock, PenTool, Terminal } from 'lucide-react';
import { FEATURES } from '@/constants/landing.constants';
import { Eyebrow } from './eyebrow';

const ICONS = [PenTool, Lock, DatabaseZap] as const;

const SNIPPET = `import { buildCardUrl } from 'cardboard-url';

const image = buildCardUrl({
  baseUrl: process.env.CARDBOARD_API_URL,
  templateId: 'blog-post',
  secret: process.env.CARDBOARD_SIGNING_KEY,
  fields: { title: post.title },
});`;

export function FeatureGrid() {
  return (
    <section aria-labelledby="features" className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Eyebrow>02 / Under the hood</Eyebrow>
        <h2 id="features" className="max-w-2xl font-display text-4xl tracking-tight">
          One renderer, in the browser and on the server.
        </h2>
      </div>
      <div className="grid border-t border-l sm:grid-cols-2">
        {FEATURES.map((feature, index) => {
          const Icon = ICONS[index] ?? PenTool;
          return (
            <article key={feature.label} className="flex flex-col gap-4 border-r border-b p-8">
              <span className="flex items-center gap-2 font-code text-xs text-muted-foreground">
                <Icon className="size-3.5" />
                {feature.label}
              </span>
              <p className="text-lg leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">{feature.lead}</span> {feature.body}
              </p>
            </article>
          );
        })}
        <article className="flex flex-col gap-4 border-r border-b p-8">
          <span className="flex items-center gap-2 font-code text-xs text-muted-foreground">
            <Terminal className="size-3.5" />
            cardboard-url
          </span>
          <div className="overflow-hidden rounded-lg border bg-muted/50">
            <div className="flex items-center gap-1.5 border-b px-3 py-2">
              <span className="size-2 rounded-full bg-muted-foreground/40" />
              <span className="size-2 rounded-full bg-muted-foreground/40" />
              <span className="size-2 rounded-full bg-muted-foreground/40" />
              <span className="ml-2 font-code text-[11px] text-muted-foreground">og-image.ts</span>
            </div>
            <pre className="overflow-x-auto p-4 font-code text-xs leading-relaxed text-muted-foreground">
              {SNIPPET}
            </pre>
          </div>
        </article>
      </div>
    </section>
  );
}
