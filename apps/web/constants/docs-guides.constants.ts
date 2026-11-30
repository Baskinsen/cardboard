import type { Guide } from '@/types/docs.types';
import { SIGNERS } from './docs-signers.constants';

export const FRAMEWORK_GUIDES: readonly Guide[] = [
  {
    id: 'next-app',
    label: 'Next.js (App Router)',
    files: [
      {
        name: 'app/blog/[slug]/page.tsx',
        code: `import type { Metadata } from 'next';
import { buildCardUrl } from 'cardboard-url';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getPost((await params).slug);
  const image = buildCardUrl({
    baseUrl: 'https://api.cardboard.ayooluwa.me',
    templateId: 'your-template-id',
    secret: process.env.CARDBOARD_SIGNING_KEY,
    fields: { title: post.title },
  });
  return {
    title: post.title,
    openGraph: { images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', images: [image] },
  };
}`,
      },
    ],
  },
  {
    id: 'next-pages',
    label: 'Next.js (Pages Router)',
    note: 'getStaticProps works the same way.',
    files: [
      {
        name: 'pages/blog/[slug].tsx',
        code: `import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import { buildCardUrl } from 'cardboard-url';

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const post = await getPost(String(params?.slug));
  const image = buildCardUrl({
    baseUrl: 'https://api.cardboard.ayooluwa.me',
    templateId: 'your-template-id',
    secret: process.env.CARDBOARD_SIGNING_KEY,
    fields: { title: post.title },
  });
  return { props: { post, image } };
};

export default function PostPage({ post, image }: { post: Post; image: string }) {
  return (
    <>
      <Head>
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={image} />
      </Head>
      <h1>{post.title}</h1>
    </>
  );
}`,
      },
    ],
  },
  {
    id: 'astro',
    label: 'Astro',
    note: 'The frontmatter runs on the server or at build time, so the key never reaches the browser.',
    files: [
      {
        name: 'src/layouts/Post.astro',
        code: `---
import { buildCardUrl } from 'cardboard-url';

const { title } = Astro.props;
const image = buildCardUrl({
  baseUrl: 'https://api.cardboard.ayooluwa.me',
  templateId: 'your-template-id',
  secret: import.meta.env.CARDBOARD_SIGNING_KEY,
  fields: { title },
});
---

<head>
  <meta property="og:image" content={image} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={image} />
</head>`,
      },
    ],
  },
  {
    id: 'sveltekit',
    label: 'SvelteKit',
    files: [
      {
        name: 'src/routes/blog/[slug]/+page.server.ts',
        code: `import { CARDBOARD_SIGNING_KEY } from '$env/static/private';
import { buildCardUrl } from 'cardboard-url';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const post = await getPost(params.slug);
  const image = buildCardUrl({
    baseUrl: 'https://api.cardboard.ayooluwa.me',
    templateId: 'your-template-id',
    secret: CARDBOARD_SIGNING_KEY,
    fields: { title: post.title },
  });
  return { post, image };
};`,
      },
      {
        name: 'src/routes/blog/[slug]/+page.svelte',
        code: `<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <meta property="og:image" content={data.image} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={data.image} />
</svelte:head>

<h1>{data.post.title}</h1>`,
      },
    ],
  },
  {
    id: 'nuxt',
    label: 'Nuxt',
    note: 'Sign in a server route so the key stays on the server. Set the key as NUXT_CARDBOARD_SIGNING_KEY.',
    files: [
      {
        name: 'nuxt.config.ts',
        code: `export default defineNuxtConfig({
  runtimeConfig: { cardboardSigningKey: '' },
});`,
      },
      {
        name: 'server/api/posts/[slug].get.ts',
        code: `import { buildCardUrl } from 'cardboard-url';

export default defineEventHandler(async (event) => {
  const post = await getPost(getRouterParam(event, 'slug'));
  const { cardboardSigningKey } = useRuntimeConfig(event);
  const image = buildCardUrl({
    baseUrl: 'https://api.cardboard.ayooluwa.me',
    templateId: 'your-template-id',
    secret: cardboardSigningKey,
    fields: { title: post.title },
  });
  return { ...post, image };
});`,
      },
      {
        name: 'pages/blog/[slug].vue',
        code: `<script setup lang="ts">
const route = useRoute();
const { data: post } = await useFetch(\`/api/posts/\${route.params.slug}\`);

useSeoMeta({
  ogImage: () => post.value?.image,
  twitterCard: 'summary_large_image',
  twitterImage: () => post.value?.image,
});
</script>`,
      },
    ],
  },
  {
    id: 'react-router',
    label: 'React Router / Remix',
    note: 'A .server.ts file is never sent to the browser.',
    files: [
      {
        name: 'app/card.server.ts',
        code: `import { buildCardUrl } from 'cardboard-url';

export function cardImage(fields: Record<string, string>): string {
  return buildCardUrl({
    baseUrl: 'https://api.cardboard.ayooluwa.me',
    templateId: 'your-template-id',
    secret: process.env.CARDBOARD_SIGNING_KEY,
    fields,
  });
}`,
      },
      {
        name: 'app/routes/blog.$slug.tsx',
        code: `import { cardImage } from '~/card.server';
import type { Route } from './+types/blog.$slug';

export async function loader({ params }: Route.LoaderArgs) {
  const post = await getPost(params.slug);
  return { post, image: cardImage({ title: post.title }) };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: data?.post.title },
    { property: 'og:image', content: data?.image },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: data?.image },
  ];
}`,
      },
    ],
  },
  {
    id: 'express',
    label: 'Express',
    note: 'Any template engine that escapes attributes works, such as EJS, Pug or Handlebars.',
    files: [
      {
        name: 'server.js',
        code: `import express from 'express';
import { buildCardUrl } from 'cardboard-url';

const app = express();
app.set('view engine', 'ejs');

app.get('/blog/:slug', async (req, res) => {
  const post = await getPost(req.params.slug);
  const image = buildCardUrl({
    baseUrl: 'https://api.cardboard.ayooluwa.me',
    templateId: 'your-template-id',
    secret: process.env.CARDBOARD_SIGNING_KEY,
    fields: { title: post.title },
  });
  res.render('post', { post, image });
});`,
      },
      {
        name: 'views/post.ejs',
        code: `<head>
  <meta property="og:image" content="<%= image %>" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="<%= image %>" />
</head>`,
      },
    ],
  },
];

export const LANGUAGE_GUIDES: readonly Guide[] = [
  {
    id: 'python',
    label: 'Python',
    note: 'Flask and FastAPI work the same way: build the link in the route and pass it to the template.',
    files: [
      { name: 'cardboard.py', code: SIGNERS.python },
      {
        name: 'blog/views.py (Django)',
        code: `import os

from django.shortcuts import get_object_or_404, render

from cardboard import card_url


def post_detail(request, slug):
    post = get_object_or_404(Post, slug=slug)
    image = card_url("your-template-id", {"title": post.title}, os.environ["CARDBOARD_SIGNING_KEY"])
    return render(request, "blog/post.html", {"post": post, "card_image": image})`,
      },
      {
        name: 'blog/templates/blog/post.html',
        code: `<meta property="og:image" content="{{ card_image }}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{{ card_image }}">`,
      },
    ],
  },
  {
    id: 'ruby',
    label: 'Ruby',
    files: [
      { name: 'app/lib/cardboard_url.rb', code: SIGNERS.ruby },
      {
        name: 'app/views/posts/show.html.erb (Rails)',
        code: `<% image = CardboardUrl.build("your-template-id", { "title" => @post.title }, ENV.fetch("CARDBOARD_SIGNING_KEY")) %>
<% content_for :head do %>
  <meta property="og:image" content="<%= image %>">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="<%= image %>">
<% end %>`,
      },
    ],
  },
  {
    id: 'php',
    label: 'PHP',
    note: 'In WordPress, put the function and the hook in your theme’s functions.php, and define CARDBOARD_SIGNING_KEY in wp-config.php. If an SEO plugin already prints og:image, turn its image off.',
    files: [
      { name: 'cardboard.php', code: SIGNERS.php },
      {
        name: 'resources/views/posts/show.blade.php (Laravel)',
        code: `@php($image = cardboard_url('your-template-id', ['title' => $post->title], config('services.cardboard.key')))
<meta property="og:image" content="{{ $image }}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{{ $image }}">`,
      },
      {
        name: 'functions.php (WordPress)',
        code: `add_action('wp_head', function () {
    if (!is_singular()) {
        return;
    }
    $image = esc_attr(cardboard_url('your-template-id', ['title' => get_the_title()], CARDBOARD_SIGNING_KEY));
    echo "<meta property=\\"og:image\\" content=\\"{$image}\\" />\\n";
    echo "<meta name=\\"twitter:card\\" content=\\"summary_large_image\\" />\\n";
    echo "<meta name=\\"twitter:image\\" content=\\"{$image}\\" />\\n";
});`,
      },
    ],
  },
  {
    id: 'go',
    label: 'Go',
    files: [
      { name: 'cardboard/cardboard.go', code: SIGNERS.go },
      {
        name: 'handler.go (html/template)',
        code: `func postHandler(w http.ResponseWriter, r *http.Request) {
	post := getPost(r.PathValue("slug"))
	image := cardboard.CardURL("your-template-id", map[string]string{"title": post.Title}, os.Getenv("CARDBOARD_SIGNING_KEY"))
	postTemplate.Execute(w, map[string]any{"Post": post, "CardImage": image})
}`,
      },
      {
        name: 'templates/post.html',
        code: `<meta property="og:image" content="{{.CardImage}}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{{.CardImage}}">`,
      },
    ],
  },
  {
    id: 'java',
    label: 'Java',
    files: [
      { name: 'CardboardUrl.java', code: SIGNERS.java },
      {
        name: 'PostController.java (Spring)',
        code: `@GetMapping("/blog/{slug}")
public String post(@PathVariable String slug, Model model) throws GeneralSecurityException {
    Post post = posts.find(slug);
    model.addAttribute("post", post);
    model.addAttribute("cardImage", CardboardUrl.build(
        "your-template-id", Map.of("title", post.getTitle()), System.getenv("CARDBOARD_SIGNING_KEY")));
    return "post";
}`,
      },
      {
        name: 'templates/post.html (Thymeleaf)',
        code: `<meta property="og:image" th:content="\${cardImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" th:content="\${cardImage}">`,
      },
    ],
  },
];
