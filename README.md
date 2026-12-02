# Cardboard

**Design your social cards once, then render any of them from a URL.**

Cardboard is a canvas editor for Open Graph and Twitter images, plus an API that turns a card into
a PNG from a link. Design a template, mark what changes per page (a title, an author, an avatar),
and every page gets its own image:

```
https://api.cardboard.ayooluwa.me/api/card/<template-id>?title=Hello%20world&s=<signature>
```

**Live:** [cardboard.ayooluwa.me](https://cardboard.ayooluwa.me) · **Package:**
[`cardboard-url`](https://www.npmjs.com/package/cardboard-url)

![Landing page with the live demo](docs/images/landing.png)

## Why I built this

Every blog post, docs page and launch deserves a good social image, but making one means opening
a design tool, duplicating last week's file, retyping a title and exporting a PNG, every time.
I wanted to design the card once and have each page fill in its own title from a URL, the way the
rest of a site is generated.

It was also a way to learn two things properly: NestJS for a real backend, and the Canvas 2D API,
which draws every card. The same drawing code runs in the browser editor and on the server, so the
image you design is exactly the image the API returns.

## What it does

- **Editor**: text, rectangles, images and gradients; move, resize and snap; undo and redo; type
  directly on the canvas.
- **Changes per card**: any text or image layer can be filled in per page; everything else stays
  as designed.
- **Render API**: `GET /api/card/:id` returns a 1200×630 PNG, signed so nobody can put their own
  words on your design, cached in memory and object storage.
- **Templates**: four starters, a dashboard with thumbnails, uploads, and a Share dialog with the
  link, the meta tags and a code example.
- **`cardboard-url`**: an npm package to build signed links from your own server.

![Editor with the Blog post starter](docs/images/editor.png)

![Templates page](docs/images/templates.png)

## How it works

```
Browser editor ──► drawScene(ctx, scene, data) ◄── NestJS render API
     (canvas)        packages/scene                (@napi-rs/canvas)
```

1. The editor stores a card as a versioned **scene** (JSON, validated with Zod).
2. A card URL carries the template id, field values and an **HMAC signature** made with the
   template owner's signing key.
3. The API checks the signature, loads the template, and looks for the PNG in memory, then in
   **Cloudflare R2**, keyed by a hash of template, version and fields.
4. On a miss it loads any images (uploads from R2; links fetched safely: HTTPS, public addresses
   only, 5 MB, 3 s), draws the scene with the same `drawScene` the editor uses, stores and returns
   the PNG.

## Stack

| Part     | Choice                                                                                      |
| -------- | ------------------------------------------------------------------------------------------- |
| Monorepo | pnpm workspaces + Turborepo                                                                 |
| Web      | Next.js 16 (App Router), React 19, Tailwind CSS, shadcn/ui, Zustand                         |
| API      | NestJS 12, `@napi-rs/canvas`                                                                |
| Shared   | `packages/scene` (schema, `drawScene`, text layout), `fonts`, `db`, `keys`, `cardboard-url` |
| Data     | Postgres + Drizzle ORM; Cloudflare R2 for uploads and rendered PNGs                         |
| Auth     | Better Auth with GitHub sign-in                                                             |
| Tests    | Vitest, image snapshot tests, Playwright, Supertest                                         |
| Hosting  | Vercel (web and API), Neon Postgres, Cloudflare R2                                          |

```
apps/web               Next.js: landing, docs, dashboard, editor
apps/api               NestJS: render API
packages/scene         Scene schema, drawScene, text layout, fields
packages/fonts         Bundled fonts used by both sides
packages/db            Drizzle schema, migrations, client
packages/keys          Per-user signing key derivation
packages/cardboard-url Published npm package for signed links
examples/next-og       A Next.js page using cardboard-url for its og:image
```

## Running it locally

Requires Node 24, pnpm 10 (via Corepack) and Docker.

```bash
corepack enable
pnpm install
cp .env.example .env        # fill in GitHub OAuth, R2 and secrets
docker compose up -d --wait # Postgres
pnpm db:migrate
pnpm dev                    # web on :3000, API on :3001
```

Checks: `pnpm lint`, `pnpm typecheck`, `pnpm test`, plus
`pnpm --filter @cardboard/web test:e2e` and `pnpm --filter @cardboard/api test:e2e`.

## Deploying

Both apps deploy to Vercel as two projects from this repository: Root Directory `apps/web`, and
`apps/api` (its `vercel.json` builds the shared packages and runs database migrations). Postgres
is Neon; set `DATABASE_URL` to the pooled connection and `DATABASE_URL_UNPOOLED` to the direct
one. `.env.example` lists every variable.

To host elsewhere, `apps/api/Dockerfile` and `apps/web/Dockerfile` build from the repository
root; the API image runs migrations before it starts.

## Docs

- [Product docs](https://cardboard.ayooluwa.me/docs): card URLs, fields, signing keys, caching.
- `docs/learning/M1.md` to `M6.md`: what was built in each milestone and the concepts behind it.

## License

MIT
