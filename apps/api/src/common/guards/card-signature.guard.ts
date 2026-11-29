import { SIGNATURE_PARAM } from 'cardboard-url/constants';
import { verifyCardSignature } from 'cardboard-url';
import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import type { Env } from '../../types/env.types.js';

@Injectable()
export class CardSignatureGuard implements CanActivate {
  constructor(private readonly config: ConfigService<Env, true>) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const templateId = request.params['templateId'];
    const fields: Record<string, string> = {};
    let signature: string | null = null;

    for (const [key, value] of Object.entries(request.query)) {
      if (typeof value !== 'string') return false;
      if (key === SIGNATURE_PARAM) signature = value;
      else fields[key] = value;
    }

    if (typeof templateId !== 'string' || signature === null) return false;
    return verifyCardSignature(
      this.config.get('RENDER_SIGNING_SECRET', { infer: true }),
      templateId,
      fields,
      signature,
    );
  }
}
