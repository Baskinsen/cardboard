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
import type { DemoFields } from '@/types/demo.types';

interface LiveDemoProps {
  readonly scene: Scene;
  readonly initialFields: DemoFields;
  readonly initialUrl: string | null;
}

const LINK_DELAY_MS = 600;

export function LiveDemo({ scene, initialFields, initialUrl }: LiveDemoProps) {
  const [fields, setFields] = useState<DemoFields>(initialFields);
  const [url, setUrl] = useState(initialUrl);
  const [loading, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const requestLink = (next: DemoFields) =>
    startTransition(async () => {
      const result = await createDemoLink(next);
      if (result.ok) setUrl(result.url);
      else toast.error(result.error);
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
    <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
      <div className="flex flex-col gap-4">
        {(
          [
            ['title', 'Title'],
            ['author', 'Author'],
            ['date', 'Date'],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="flex flex-col gap-1.5">
            <Label htmlFor={`demo-${key}`}>{label}</Label>
            <Input
              id={`demo-${key}`}
              value={fields[key]}
              maxLength={DEMO_FIELD_MAX_LENGTH}
              onChange={(event) => update(key, event.target.value)}
            />
          </div>
        ))}
        <p className="text-xs text-muted-foreground">
          The preview updates as you type. A moment later the server renders the same card as a PNG
          from its URL.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <figure className="flex flex-col gap-2">
          <CardThumbnail scene={scene} values={fields} label="Live preview of the card" />
          <figcaption className="text-xs text-muted-foreground">In your browser</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          <div className="relative aspect-[1200/630] overflow-hidden rounded-md bg-muted">
            {url && (
              <Image
                unoptimized
                width={1200}
                height={630}
                src={url}
                alt="The same card rendered by the Cardboard API"
                className={`h-full w-full object-cover transition-opacity ${loading ? 'opacity-60' : ''}`}
              />
            )}
          </div>
          <figcaption className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>From the render API</span>
            <span className="flex gap-1">
              <Button variant="ghost" size="xs" onClick={copy} disabled={!url}>
                <Copy />
                Copy link
              </Button>
              <Button asChild variant="ghost" size="xs" disabled={!url}>
                <a href={url ?? undefined} target="_blank" rel="noreferrer">
                  <ExternalLink />
                  Open
                </a>
              </Button>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
