'use client';

import type { Scene } from '@cardboard/scene/types';
import { Copy, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { createDemoLink } from '@/app/demo-actions';
import { CardThumbnail } from '@/components/cards/card-thumbnail';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DEMO_FIELD_MAX_LENGTH } from '@/constants/demo.constants';
import { requestLine } from '@/lib/landing/request-line.util';
import { cn } from '@/lib/utils';
import type { DemoFields } from '@/types/demo.types';

interface LiveDemoProps {
  readonly scene: Scene;
  readonly initialFields: DemoFields;
  readonly initialUrl: string | null;
}

const LINK_DELAY_MS = 600;

const FIELDS = [
  ['title', 'Title'],
  ['author', 'Author'],
  ['date', 'Date'],
] as const;

export function LiveDemo({ scene, initialFields, initialUrl }: LiveDemoProps) {
  const [fields, setFields] = useState<DemoFields>(initialFields);
  const [url, setUrl] = useState(initialUrl);
  const [loadMs, setLoadMs] = useState<number | null>(null);
  const [loading, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestedAt = useRef<number | null>(null);

  const requestLink = (next: DemoFields) =>
    startTransition(async () => {
      const result = await createDemoLink(next);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      requestedAt.current = performance.now();
      setUrl(result.url);
    });

  const update = (key: keyof DemoFields, value: string) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => requestLink(next), LINK_DELAY_MS);
  };

  const copy = async () => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    toast.success('Image link copied');
  };

  return (
    <div className="overflow-hidden rounded-2xl border bg-card/60 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <span className="inline-flex items-center gap-1.5 font-code text-[11px] text-emerald-600 dark:text-emerald-400">
          <span aria-hidden className="animate-status size-1.5 rounded-full bg-emerald-400" />
          LIVE
        </span>
        <code
          aria-label="Request"
          className="min-w-0 flex-1 truncate rounded-md border bg-background/60 px-3 py-1.5 font-code text-xs text-muted-foreground"
        >
          {url ? requestLine(url) : 'GET /api/card/…'}
        </code>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Copy image link"
          onClick={copy}
          disabled={!url}
        >
          <Copy />
        </Button>
        <Button asChild variant="ghost" size="icon-sm" aria-label="Open image" disabled={!url}>
          <a href={url ?? undefined} target="_blank" rel="noreferrer">
            <ExternalLink />
          </a>
        </Button>
      </div>
      <div className="grid gap-6 p-5 lg:grid-cols-[18rem_1fr]">
        <div className="flex flex-col gap-4">
          {FIELDS.map(([key, label]) => (
            <div key={key} className="flex flex-col gap-1.5">
              <Label
                htmlFor={`demo-${key}`}
                className="font-code text-[11px] text-muted-foreground"
              >
                ?{key}=<span className="sr-only">{label}</span>
              </Label>
              <Input
                id={`demo-${key}`}
                aria-label={label}
                value={fields[key]}
                maxLength={DEMO_FIELD_MAX_LENGTH}
                onChange={(event) => update(key, event.target.value)}
              />
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            The preview redraws as you type. A moment later the server renders the same card from
            its URL.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="flex flex-col gap-2">
            <CardThumbnail scene={scene} values={fields} label="Live preview of the card" />
            <figcaption className="font-code text-[11px] text-muted-foreground">
              canvas · browser
            </figcaption>
          </figure>
          <figure className="flex flex-col gap-2">
            <div className="aspect-[1200/630] overflow-hidden rounded-md bg-muted">
              {url && (
                <Image
                  unoptimized
                  width={1200}
                  height={630}
                  src={url}
                  alt="The same card rendered by the Cardboard API"
                  onLoad={() => {
                    if (requestedAt.current !== null) {
                      setLoadMs(Math.round(performance.now() - requestedAt.current));
                      requestedAt.current = null;
                    }
                  }}
                  className={cn(
                    'h-full w-full object-cover transition-opacity',
                    loading && 'opacity-60',
                  )}
                />
              )}
            </div>
            <figcaption className="flex flex-wrap gap-1.5 font-code text-[11px] text-muted-foreground">
              {['200', 'image/png', '1200×630', loadMs === null ? 'cached' : `${loadMs} ms`].map(
                (chip) => (
                  <span key={chip} className="rounded border px-1.5 py-0.5">
                    {chip}
                  </span>
                ),
              )}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
