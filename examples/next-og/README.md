# Next.js example: Cardboard as the Open Graph image

A one-page Next.js site whose `og:image` and `twitter:image` come from `cardboard-url`.

```bash
cp .env.example .env.local   # fill in the three values
npm install
npm run dev                  # http://localhost:4000
```

- `CARDBOARD_API_URL`: the Cardboard API, e.g. `http://localhost:3001` or your Railway URL.
- `CARDBOARD_TEMPLATE_ID`: Share → In your code, in the Cardboard editor.
- `CARDBOARD_SIGNING_KEY`: Dashboard → Signing key.

Check it: view the page source and find `<meta property="og:image" …>`, or open the image link.
This folder is not part of the pnpm workspace, so it installs `cardboard-url` from npm like any
other site would.
