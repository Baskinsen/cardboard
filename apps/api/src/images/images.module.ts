import { Module } from '@nestjs/common';
import { UploadsModule } from '../uploads/uploads.module.js';
import { ImagesService } from './images.service.js';
import { RemoteImageService } from './remote-image.service.js';

@Module({
  imports: [UploadsModule],
  providers: [ImagesService, RemoteImageService],
  exports: [ImagesService],
})
export class ImagesModule {}
