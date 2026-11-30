import { Module } from '@nestjs/common';
import { ImagesModule } from '../images/images.module.js';
import { RenderModule } from '../render/render.module.js';
import { SigningKeysModule } from '../signing-keys/signing-keys.module.js';
import { StorageModule } from '../storage/storage.module.js';
import { TemplatesModule } from '../templates/templates.module.js';
import { CardController } from './card.controller.js';
import { CardService } from './card.service.js';

@Module({
  imports: [
    TemplatesModule,
    ImagesModule,
    RenderModule,
    StorageModule,
    SigningKeysModule,
  ],
  controllers: [CardController],
  providers: [CardService],
})
export class CardModule {}
