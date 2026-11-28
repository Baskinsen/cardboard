import { Module } from '@nestjs/common';
import { FontsModule } from '../fonts/fonts.module.js';
import { RenderController } from './render.controller.js';
import { RenderService } from './render.service.js';

@Module({
  imports: [FontsModule],
  controllers: [RenderController],
  providers: [RenderService],
  exports: [RenderService],
})
export class RenderModule {}
