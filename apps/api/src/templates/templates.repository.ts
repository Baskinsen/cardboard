import { templates } from '@cardboard/db/schema';
import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DATABASE } from '../common/constants/database.constants.js';
import type { Database } from '../types/database.types.js';
import type { TemplateRecord } from '../types/template.types.js';

@Injectable()
export class TemplatesRepository {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async findById(id: string): Promise<TemplateRecord | null> {
    const [row] = await this.db
      .select({
        id: templates.id,
        userId: templates.userId,
        version: templates.version,
        scene: templates.scene,
      })
      .from(templates)
      .where(eq(templates.id, id))
      .limit(1);
    return row ?? null;
  }
}
