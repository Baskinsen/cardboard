import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.config.js';
import { HealthModule } from './health/health.module.js';
import { RenderModule } from './render/render.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
      validate: validateEnv,
    }),
    HealthModule,
    RenderModule,
  ],
})
export class AppModule {}
