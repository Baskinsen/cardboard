export type DemoFields = Readonly<Record<'title' | 'author' | 'date', string>>;

export type DemoLinkResult =
  { readonly ok: true; readonly url: string } | { readonly ok: false; readonly error: string };
