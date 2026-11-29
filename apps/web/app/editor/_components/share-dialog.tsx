'use client';

import { listFields } from '@cardboard/scene/fields';
import { Copy, ExternalLink, Share2 } from 'lucide-react';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEditorStore, useEditorStoreApi } from '@/hooks/use-editor-store';
import { sampleFieldValues } from '@/lib/editor/field-values.util';
import { layerLabel } from '@/lib/editor/layer-factory.util';
import { findLayer } from '@/lib/editor/scene-edit.util';
import { metaTagsSnippet, packageSnippet } from '@/lib/share/snippets.util';
import type { ShareLink } from '@/types/share.types';
import { createCardLink } from '../upload-actions';
import { TextField } from './fields/text-field';

export function ShareDialog({ disabled }: { disabled: boolean }) {
  const store = useEditorStoreApi();
  const scene = useEditorStore((state) => state.scene);
  const sampleValues = useEditorStore((state) => state.sampleValues);
  const setSampleValue = useEditorStore((state) => state.setSampleValue);
  const [link, setLink] = useState<ShareLink | null>(null);
  const [pending, startTransition] = useTransition();
  const fields = listFields(scene);

  const refresh = () =>
    startTransition(async () => {
      const { templateId } = store.getState();
      if (!templateId) return;
      const keys = new Set(fields.map((field) => field.key));
      const values = Object.fromEntries(
        Object.entries(sampleFieldValues(store.getState().sampleValues)).filter(([key]) =>
          keys.has(key),
        ),
      );
      const result = await createCardLink({ templateId, fields: values });
      if (result.ok) setLink(result);
      else toast.error(result.error);
    });

  const copy = async (text: string, what: string) => {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} copied`);
  };

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) refresh();
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" disabled={disabled}>
          <Share2 />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Share this card</DialogTitle>
          <DialogDescription>
            Use the link as the social image for a page. Each page can fill in its own values.
          </DialogDescription>
        </DialogHeader>

        {fields.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => {
              const layer = findLayer(scene, field.layerId);
              return (
                <div key={field.key} onBlur={refresh}>
                  <TextField
                    label={layer ? layerLabel(layer) : field.key}
                    value={sampleValues[field.key] ?? ''}
                    placeholder={field.type === 'image' ? 'Image link' : field.defaultValue}
                    onChange={(value) => setSampleValue(field.key, value)}
                  />
                </div>
              );
            })}
          </div>
        )}

        <Tabs defaultValue="link">
          <TabsList>
            <TabsTrigger value="link">Link</TabsTrigger>
            <TabsTrigger value="html">For your website</TabsTrigger>
            <TabsTrigger value="code">In your code</TabsTrigger>
          </TabsList>

          <TabsContent value="link" className="flex flex-col gap-3">
            <Snippet text={link?.url ?? (pending ? 'Creating link…' : '')} label="Image link" />
            <div className="flex gap-2">
              <Button
                size="sm"
                disabled={!link}
                onClick={() => link && copy(link.url, 'Image link')}
              >
                <Copy />
                Copy link
              </Button>
              <Button asChild variant="outline" size="sm" disabled={!link}>
                <a href={link?.url} target="_blank" rel="noreferrer">
                  <ExternalLink />
                  Open image
                </a>
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="html" className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              Paste these tags into the page&apos;s <code>&lt;head&gt;</code>. Social sites will
              show this card when the page is shared.
            </p>
            {link && <Snippet text={metaTagsSnippet(link.url)} label="Meta tags" />}
            <Button
              size="sm"
              className="self-start"
              disabled={!link}
              onClick={() => link && copy(metaTagsSnippet(link.url), 'Meta tags')}
            >
              <Copy />
              Copy tags
            </Button>
          </TabsContent>

          <TabsContent value="code" className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              Build a link per page on your server with the cardboard-url package. Set
              CARDBOARD_SIGNING_KEY to the signing key from your dashboard.
            </p>
            {link && (
              <Snippet
                text={packageSnippet({ ...link, fieldKeys: fields.map((field) => field.key) })}
                label="Code example"
              />
            )}
            <Button
              size="sm"
              className="self-start"
              disabled={!link}
              onClick={() =>
                link &&
                copy(
                  packageSnippet({ ...link, fieldKeys: fields.map((field) => field.key) }),
                  'Code',
                )
              }
            >
              <Copy />
              Copy code
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function Snippet({ text, label }: { text: string; label: string }) {
  return (
    <pre
      aria-label={label}
      className="max-h-56 overflow-auto rounded-md border bg-muted/40 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap"
    >
      {text}
    </pre>
  );
}
