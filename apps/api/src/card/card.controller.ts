import {
  Controller,
  Get,
  Param,
  Query,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  CARD_CACHE_CONTROL,
  CARD_CACHE_STATUS_HEADER,
} from '../common/constants/card.constants.js';
import { RateLimitGuard } from '../common/guards/rate-limit.guard.js';
import { CardQueryPipe } from '../common/pipes/card-query.pipe.js';
import type { CardQuery } from '../types/card.types.js';
import { CardService } from './card.service.js';

@Controller('api/card')
@UseGuards(RateLimitGuard)
export class CardController {
  constructor(private readonly card: CardService) {}

  @Get(':templateId')
  async render(
    @Param('templateId') templateId: string,
    @Query(CardQueryPipe) query: CardQuery,
    @Res({ passthrough: true }) response: Response,
  ): Promise<StreamableFile> {
    const card = await this.card.render(templateId, query);
    response.setHeader('Cache-Control', CARD_CACHE_CONTROL);
    response.setHeader(CARD_CACHE_STATUS_HEADER, card.cache);
    return new StreamableFile(card.png, { type: 'image/png' });
  }
}
