import type { ImageRefusalReason } from '../../types/image.types.js';

export class ImageRefusedError extends Error {
  readonly code = 'IMAGE_REFUSED';

  constructor(
    readonly reason: ImageRefusalReason,
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = 'ImageRefusedError';
  }
}
