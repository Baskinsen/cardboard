import { SIGNATURE_PARAM } from 'cardboard-url/constants';
import {
  BadRequestException,
  Injectable,
  type PipeTransform,
} from '@nestjs/common';
import { z } from 'zod';
import {
  MAX_CARD_FIELDS,
  MAX_CARD_FIELD_LENGTH,
} from '../constants/card.constants.js';
import type { CardQuery } from '../../types/card.types.js';

const cardQuerySchema = z
  .record(z.string(), z.string().max(MAX_CARD_FIELD_LENGTH))
  .refine((query) => Object.keys(query).length <= MAX_CARD_FIELDS + 1, {
    message: `At most ${MAX_CARD_FIELDS} fields`,
  });

@Injectable()
export class CardQueryPipe implements PipeTransform<unknown, CardQuery> {
  transform(value: unknown): CardQuery {
    const result = cardQuerySchema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException(z.prettifyError(result.error));
    }
    const { [SIGNATURE_PARAM]: signature, ...fields } = result.data;
    return { fields, signature: signature ?? null };
  }
}
