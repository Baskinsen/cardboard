import { buildCardUrl } from 'cardboard-url';
import type { Metadata } from 'next';

const post = {
  title: 'Social cards from a single URL',
  summary: 'This page sets its Open Graph image with the cardboard-url package.',
};

function socialImage(): string {
  return buildCardUrl({
    baseUrl: process.env.CARDBOARD_API_URL ?? '',
    templateId: process.env.CARDBOARD_TEMPLATE_ID ?? '',
    secret: process.env.CARDBOARD_SIGNING_KEY,
    fields: { title: post.title },
  });
}

export function generateMetadata(): Metadata {
  const image = socialImage();
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', images: [image] },
  };
}

export default function Page() {
  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.summary}</p>
      <img src={socialImage()} alt="" width={600} height={315} />
    </main>
  );
}
