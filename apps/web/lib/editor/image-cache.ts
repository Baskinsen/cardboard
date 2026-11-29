type ImageEntry =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly image: HTMLImageElement }
  | { readonly status: 'failed' };

export class ImageCache {
  readonly #entries = new Map<string, ImageEntry>();
  readonly #onChange: () => void;

  constructor(onChange: () => void) {
    this.#onChange = onChange;
  }

  resolve(
    sources: readonly string[],
    toUrl: (source: string) => string,
  ): Map<string, HTMLImageElement> {
    const images = new Map<string, HTMLImageElement>();
    for (const src of sources) {
      const entry = this.#entries.get(src) ?? this.#load(src, toUrl(src));
      if (entry.status === 'loaded') images.set(src, entry.image);
    }
    return images;
  }

  #load(src: string, url: string): ImageEntry {
    const entry: ImageEntry = { status: 'loading' };
    this.#entries.set(src, entry);
    const image = new Image();
    image.onload = () => {
      this.#entries.set(src, { status: 'loaded', image });
      this.#onChange();
    };
    image.onerror = () => {
      this.#entries.set(src, { status: 'failed' });
      this.#onChange();
    };
    image.src = url;
    return entry;
  }
}
