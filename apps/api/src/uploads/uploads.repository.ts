import { uploads } from '@cardboard/db/schema';
import { Inject, Injectable } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';
import { DATABASE } from '../common/constants/database.constants.js';
import type { Database } from '../types/database.types.js';

@Injectable()
export class UploadsRepository {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async findKey(id: string, userId: string): Promise<string | null> {
    const [row] = await this.db
      .select({ key: uploads.key })
      .from(uploads)
      .where(and(eq(uploads.id, id), eq(uploads.userId, userId)))
      .limit(1);
    return row?.key ?? null;
  }
}
