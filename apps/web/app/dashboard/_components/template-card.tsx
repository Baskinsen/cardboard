'use client';

import { Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useTransition } from 'react';
import { Board } from '@/components/brand/board';
import { CardThumbnail } from '@/components/cards/card-thumbnail';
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
import type { TemplateCardData } from '@/types/template.types';
import { removeTemplate } from '../actions';

export function TemplateCard({ template }: { template: TemplateCardData }) {
  const [deleting, startTransition] = useTransition();

  return (
    <li className="group flex flex-col gap-2">
      <Link
        href={`/editor/${template.id}`}
        className="block rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Board>
          {template.scene ? (
            <CardThumbnail
              scene={template.scene}
              label={`Preview of ${template.name}`}
              className="rounded-none"
            />
          ) : (
            <div className="flex aspect-[1200/630] items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
              Preview unavailable
            </div>
          )}
        </Board>
      </Link>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/editor/${template.id}`}
            className="block truncate text-sm font-medium hover:underline"
          >
            {template.name}
          </Link>
          <p className="text-xs text-muted-foreground">
            Edited {template.updatedAt.toLocaleDateString('en-GB')}
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${template.name}`}
              disabled={deleting}
            >
              <Trash2 />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete “{template.name}”?</AlertDialogTitle>
              <AlertDialogDescription>
                Its links will stop working. This can&apos;t be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={() => startTransition(() => removeTemplate(template.id))}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </li>
  );
}
