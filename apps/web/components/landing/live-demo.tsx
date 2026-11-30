'use client';

import type { Scene } from '@cardboard/scene/types';
import { Copy, ExternalLink, ImageIcon, Square, Type } from 'lucide-react';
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

const LAYERS = [
  ['Title', Type, true],
  ['Author', Type, true],
  ['Date', Type, true],
  ['Avatar', ImageIcon, true],
  ['Background', Square, false],
] as const;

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
    <div className="overflow-hidden rounded-xl border bg-card shadow-[0_24px_48px_-28px_oklch(0_0_0/0.45)]">
      <div className="flex items-center gap-3 border-b px-4 py-2.5">
        <span className="text-sm font-medium">Demo card</span>
        <span className="font-code text-[11px] text-muted-foreground">1200 × 630</span>
        <span className="ml-auto flex gap-1">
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
        </span>
      </div>
      <div className="grid lg:grid-cols-[16rem_1fr]">
        <aside className="flex flex-col gap-6 border-b p-4 lg:border-r lg:border-b-0">
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-medium text-muted-foreground">Layers</p>
            <ul className="flex flex-col text-sm">
              {LAYERS.map(([name, Icon, changes]) => (
                <li key={name} className="flex items-center gap-2 rounded-md px-1.5 py-1">
                  <Icon className="size-3.5 text-muted-foreground" />
                  {name}
                  {changes && (
                    <span
                      role="img"
                      aria-label="Changes per card"
                      title="Changes per card"
                      className="size-1.5 rounded-full bg-selection"
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium text-muted-foreground">Card fields</p>
            {FIELDS.map(([key, label]) => (
              <div key={key} className="flex flex-col gap-1.5">
                <Label htmlFor={`demo-${key}`} className="text-xs">
                  {label}
                </Label>
                <Input
                  id={`demo-${key}`}
                  value={fields[key]}
                  maxLength={DEMO_FIELD_MAX_LENGTH}
                  onChange={(event) => update(key, event.target.value)}
                  className="h-8"
                />
              </div>
            ))}
          </div>
        </aside>
        <div className="bg-dot-grid grid content-start gap-6 p-6 sm:grid-cols-2">
          <figure className="flex flex-col gap-2">
            <CardThumbnail
              scene={scene}
              values={fields}
              label="Live preview of the card"
              className="shadow-md"
            />
            <figcaption className="text-xs text-muted-foreground">
              Canvas preview, as you type
            </figcaption>
          </figure>
          <figure className="flex flex-col gap-2">
            <div className="aspect-[1200/630] overflow-hidden rounded-md bg-muted shadow-md">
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
            <figcaption className="text-xs text-muted-foreground">
              Rendered by the API{loadMs !== null && ` in ${loadMs} ms`}
            </figcaption>
          </figure>
          <p
            className="truncate font-code text-[11px] text-muted-foreground sm:col-span-2"
            title={url ?? undefined}
          >
            {url ? requestLine(url) : 'GET /api/card/…'}
          </p>
        </div>
      </div>
    </div>
  );
}
