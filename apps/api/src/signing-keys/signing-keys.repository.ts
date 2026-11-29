import { signingKeys } from '@cardboard/db/schema';
import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DATABASE } from '../common/constants/database.constants.js';
import type { Database } from '../types/database.types.js';

@Injectable()
export class SigningKeysRepository {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async findVersion(userId: string): Promise<number | null> {
    const [row] = await this.db
      .select({ version: signingKeys.version })
      .from(signingKeys)
      .where(eq(signingKeys.userId, userId))
      .limit(1);
    return row?.version ?? null;
  }
}
