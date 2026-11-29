'use client';

import { Copy, Eye, RefreshCw } from 'lucide-react';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { regenerateSigningKey, revealSigningKey } from '../actions';

export function SigningKeyPanel() {
  const [key, setKey] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const reveal = () =>
    startTransition(async () => {
      const result = await revealSigningKey();
      if (result.ok) setKey(result.key);
      else toast.error(result.error);
    });

  const regenerate = () =>
    startTransition(async () => {
      const result = await regenerateSigningKey();
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      setKey(result.key);
      toast.success('New signing key created', {
        description: 'Update it wherever you used the old one.',
      });
    });

  const copy = async () => {
    if (!key) return;
    await navigator.clipboard.writeText(key);
    toast.success('Signing key copied');
  };

  return (
    <section aria-label="Signing key" className="flex flex-col gap-3 rounded-lg border p-4">
      <div>
        <h2 className="text-base font-semibold">Signing key</h2>
        <p className="text-sm text-muted-foreground">
          Lets your website create card links with the cardboard-url package. Keep it secret: store
          it as a server environment variable, never in browser code.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <code
          aria-label="Signing key value"
          className="min-w-0 flex-1 truncate rounded-md border bg-muted/40 px-3 py-1.5 font-mono text-xs"
        >
          {key ?? '•'.repeat(48)}
        </code>
        {key ? (
          <Button variant="outline" size="sm" onClick={copy}>
            <Copy />
            Copy
          </Button>
        ) : (
          <Button variant="outline" size="sm" onClick={reveal} disabled={pending}>
            <Eye />
            Reveal
          </Button>
        )}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" disabled={pending}>
              <RefreshCw />
              Regenerate
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Regenerate your signing key?</AlertDialogTitle>
              <AlertDialogDescription>
                Every card link signed with the current key stops working, including links already
                on your websites. Use this if the key may have leaked.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={regenerate}>
                Regenerate
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </section>
  );
}
