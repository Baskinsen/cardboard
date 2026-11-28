import { Controller, Get, Header, StreamableFile } from '@nestjs/common';
import { RenderService } from './render.service.js';

@Controller('render-check')
export class RenderController {
  constructor(private readonly renderService: RenderService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  check(): StreamableFile {
    return new StreamableFile(this.renderService.renderCheck(), {
      type: 'image/png',
    });
  }
}
