import 'server-only';
import type { Metadata } from 'next';
import { DEMO_DEFAULT_FIELDS } from '@/constants/demo.constants';
import { demoCardUrl } from '@/lib/demo';

export async function cardMetadata(title: string, description: string): Promise<Metadata> {
  const base: Metadata = {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
  try {
    const image = await demoCardUrl({ ...DEMO_DEFAULT_FIELDS, title });
    return {
      ...base,
      openGraph: {
        title,
        description,
        type: 'website',
        images: [{ url: image, width: 1200, height: 630 }],
      },
      twitter: { card: 'summary_large_image', title, description, images: [image] },
    };
  } catch {
    return base;
  }
}
