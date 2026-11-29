import { listFields } from '@cardboard/scene/fields';
import { verifyCardSignature } from 'cardboard-url';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ByteLruCache } from '../common/cache/byte-lru-cache.js';
import { InvalidSignatureError } from '../common/errors/invalid-signature.error.js';
import { ImagesService } from '../images/images.service.js';
import { RenderService } from '../render/render.service.js';
import { SigningKeysService } from '../signing-keys/signing-keys.service.js';
import { StorageService } from '../storage/storage.service.js';
import { TemplatesService } from '../templates/templates.service.js';
import type { CardQuery, RenderedCard } from '../types/card.types.js';
import type { Env } from '../types/env.types.js';
import { pickFieldValues, renderCacheKey } from '../utils/cache-key.util.js';

@Injectable()
export class CardService {
  private readonly logger = new Logger(CardService.name);
  private readonly memory: ByteLruCache;

  constructor(
    private readonly templates: TemplatesService,
    private readonly images: ImagesService,
    private readonly renderer: RenderService,
    private readonly storage: StorageService,
    private readonly signingKeys: SigningKeysService,
    private readonly config: ConfigService<Env, true>,
  ) {
    this.memory = new ByteLruCache(
      config.get('RENDER_MEMORY_CACHE_MB', { infer: true }) * 1024 * 1024,
    );
  }

  async render(templateId: string, query: CardQuery): Promise<RenderedCard> {
    const template = await this.templates.getRenderable(templateId);
    const key = await this.signingKeys.keyFor(template.userId);
    if (
      query.signature === null ||
      !verifyCardSignature(key, template.id, query.fields, query.signature)
    ) {
      throw new InvalidSignatureError();
    }

    const keys = new Set(listFields(template.scene).map((field) => field.key));
    const values = pickFieldValues(query.fields, keys);
    const bucket = this.config.get('R2_RENDERS_BUCKET', { infer: true });
    const cacheKey = renderCacheKey(template.id, template.version, values);

    const remembered = this.memory.get(cacheKey);
    if (remembered) return { png: remembered, cache: 'MEMORY' };

    const cached = await this.storage.get(bucket, cacheKey);
    if (cached) {
      this.memory.set(cacheKey, cached);
      return { png: cached, cache: 'HIT' };
    }

    const images = await this.images.loadForScene(
      template.scene,
      values,
      template.userId,
    );
    const png = this.renderer.renderPng(template.scene, values, images);
    this.memory.set(cacheKey, png);
    try {
      await this.storage.put(bucket, cacheKey, {
        body: png,
        contentType: 'image/png',
      });
    } catch (error) {
      this.logger.warn(
        `Could not cache ${cacheKey}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
    return { png, cache: 'MISS' };
  }
}
