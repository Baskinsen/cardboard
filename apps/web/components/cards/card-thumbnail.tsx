'use client';

import { drawScene } from '@cardboard/scene/draw';
import { resolveImageSources } from '@cardboard/scene/fields';
import type { Scene } from '@cardboard/scene/types';
import { useEffect, useRef } from 'react';
import { loadEditorFonts } from '@/lib/editor/fonts.util';
import { ImageCache } from '@/lib/editor/image-cache';
import { browserImageUrl } from '@/lib/editor/image-source.util';
import { cn } from '@/lib/utils';

interface CardThumbnailProps {
  readonly scene: Scene;
  readonly label: string;
  readonly className?: string;
}

const THUMBNAIL_WIDTH = 600;

export function CardThumbnail({ scene, label, className }: CardThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let cancelled = false;

    const draw = () => {
      if (cancelled) return;
      const scale = THUMBNAIL_WIDTH / scene.width;
      canvas.width = THUMBNAIL_WIDTH;
      canvas.height = Math.round(scene.height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const images = cache.resolve(resolveImageSources(scene, {}), browserImageUrl);
      drawScene<HTMLImageElement>(ctx, scene, { values: {}, images });
    };
    const cache = new ImageCache(draw);
    loadEditorFonts().then(draw, draw);

    return () => {
      cancelled = true;
    };
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className={cn('block aspect-[1200/630] w-full rounded-md bg-muted', className)}
    />
  );
}
