import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';
import { CardModule } from './card/card.module.js';
import { RATE_LIMIT_WINDOW_MS } from './common/constants/card.constants.js';
import { DomainExceptionFilter } from './common/filters/domain-exception.filter.js';
import { validateEnv } from './config/env.config.js';
import { DatabaseModule } from './database/database.module.js';
import { HealthModule } from './health/health.module.js';
import { RenderModule } from './render/render.module.js';
import type { Env } from './types/env.types.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
      validate: validateEnv,
    }),
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => [
        {
          ttl: RATE_LIMIT_WINDOW_MS,
          limit: config.get('RENDER_RATE_LIMIT_PER_MINUTE', { infer: true }),
        },
      ],
    }),
    DatabaseModule,
    HealthModule,
    RenderModule,
    CardModule,
  ],
  providers: [{ provide: APP_FILTER, useClass: DomainExceptionFilter }],
})
export class AppModule {}
