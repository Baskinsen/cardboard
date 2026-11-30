import { parseScene } from '@cardboard/scene/parse';
import { z } from 'zod';
import blogPost from '@/starters/blog-post.json';
import docsPage from '@/starters/docs-page.json';
import productLaunch from '@/starters/product-launch.json';
import quote from '@/starters/quote.json';
import type { Starter } from '@/types/starter.types';

const starterFileSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  description: z.string().min(1),
  scene: z.unknown(),
});

const STARTER_FILES: readonly unknown[] = [docsPage, quote, blogPost, productLaunch];

let starters: readonly Starter[] | null = null;

export function listStarters(): readonly Starter[] {
  starters ??= STARTER_FILES.map((file) => {
    const parsed = starterFileSchema.parse(file);
    return { ...parsed, scene: parseScene(parsed.scene) };
  });
  return starters;
}

export function findStarter(id: string): Starter | undefined {
  return listStarters().find((starter) => starter.id === id);
}
