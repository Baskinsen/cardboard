import { parseScene } from '@cardboard/scene/parse';
import { Injectable } from '@nestjs/common';
import { InvalidTemplateError } from '../common/errors/invalid-template.error.js';
import { TemplateNotFoundError } from '../common/errors/template-not-found.error.js';
import type { RenderableTemplate } from '../types/template.types.js';
import { TemplatesRepository } from './templates.repository.js';

@Injectable()
export class TemplatesService {
  constructor(private readonly templates: TemplatesRepository) {}

  async getRenderable(id: string): Promise<RenderableTemplate> {
    const record = await this.templates.findById(id);
    if (!record) throw new TemplateNotFoundError(id);
    try {
      return { ...record, scene: parseScene(record.scene) };
    } catch (error) {
      throw new InvalidTemplateError(id, { cause: error });
    }
  }
}
