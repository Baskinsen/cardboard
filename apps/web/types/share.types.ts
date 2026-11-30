export interface ShareLink {
  readonly url: string;
  readonly baseUrl: string;
  readonly templateId: string;
}

export type ShareLinkResult =
  ({ readonly ok: true } & ShareLink) | { readonly ok: false; readonly error: string };

export interface SnippetInput {
  readonly url: string;
  readonly baseUrl: string;
  readonly templateId: string;
  readonly fieldKeys: readonly string[];
}
