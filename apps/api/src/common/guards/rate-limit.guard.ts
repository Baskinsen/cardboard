import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import type { Env } from '../../types/env.types.js';
import { RATE_LIMIT_WINDOW_MS } from '../constants/card.constants.js';
import { SlidingWindowLimiter } from '../rate-limit/sliding-window-limiter.js';

@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly limiter: SlidingWindowLimiter;
  private readonly limit: number;

  constructor(config: ConfigService<Env, true>) {
    this.limit = config.get('RENDER_RATE_LIMIT_PER_MINUTE', { infer: true });
    this.limiter = new SlidingWindowLimiter(this.limit, RATE_LIMIT_WINDOW_MS);
  }

  canActivate(context: ExecutionContext): boolean {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();
    const decision = this.limiter.take(request.ip ?? 'unknown');
    response.setHeader('RateLimit-Limit', this.limit);
    response.setHeader('RateLimit-Remaining', decision.remaining);
    if (decision.allowed) return true;
    response.setHeader(
      'Retry-After',
      Math.ceil(decision.retryAfterMs / 1000).toString(),
    );
    throw new HttpException('Too many requests', HttpStatus.TOO_MANY_REQUESTS);
  }
}
