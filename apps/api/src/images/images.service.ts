import { resolveImageSources } from '@cardboard/scene/fields';
import type { FieldValues, Scene } from '@cardboard/scene/types';
import { Injectable } from '@nestjs/common';
import { type Image, loadImage } from '@napi-rs/canvas';
import { UPLOAD_SOURCE_PREFIX } from '../common/constants/image.constants.js';
import { ImageRefusedError } from '../common/errors/image-refused.error.js';
import { UploadsService } from '../uploads/uploads.service.js';
import { RemoteImageService } from './remote-image.service.js';

@Injectable()
export class ImagesService {
  constructor(
    private readonly uploads: UploadsService,
    private readonly remote: RemoteImageService,
  ) {}

  async loadForScene(
    scene: Scene,
    values: FieldValues,
    ownerId: string,
  ): Promise<Map<string, Image>> {
    const sources = resolveImageSources(scene, values);
    const images = await Promise.all(
      sources.map(
        async (source) => [source, await this.load(source, ownerId)] as const,
      ),
    );
    return new Map(images);
  }

  private async load(source: string, ownerId: string): Promise<Image> {
    const bytes = source.startsWith(UPLOAD_SOURCE_PREFIX)
      ? await this.uploads.read(
          source.slice(UPLOAD_SOURCE_PREFIX.length),
          ownerId,
        )
      : await this.remote.fetch(source);
    try {
      return await loadImage(bytes);
    } catch (error) {
      throw new ImageRefusedError('unreadable', 'Image could not be decoded', {
        cause: error,
      });
    }
  }
}
