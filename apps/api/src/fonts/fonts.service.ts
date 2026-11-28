import { Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import { fontFilesOnDisk } from '@cardboard/fonts/node';
import { GlobalFonts } from '@napi-rs/canvas';
import { FontRegistrationError } from '../common/errors/font-registration.error.js';

@Injectable()
export class FontsService implements OnModuleInit {
  private readonly logger = new Logger(FontsService.name);

  onModuleInit(): void {
    const fonts = fontFilesOnDisk();
    for (const font of fonts)
      GlobalFonts.registerFromPath(font.path, font.faceName);
    const registered = new Set(
      GlobalFonts.families.map((family) => family.family),
    );
    const missing = fonts
      .filter((font) => !registered.has(font.faceName))
      .map((font) => font.faceName);
    if (missing.length > 0) throw new FontRegistrationError(missing);
    this.logger.log(`Registered ${fonts.length} font faces`);
  }
}
