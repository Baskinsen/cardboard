export type SigningKeyResult =
  { readonly ok: true; readonly key: string } | { readonly ok: false; readonly error: string };
