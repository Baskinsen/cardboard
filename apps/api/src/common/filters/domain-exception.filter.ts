import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import { ImageRefusedError } from '../errors/image-refused.error.js';
import { InvalidTemplateError } from '../errors/invalid-template.error.js';
import { TemplateNotFoundError } from '../errors/template-not-found.error.js';

type DomainError =
  TemplateNotFoundError | InvalidTemplateError | ImageRefusedError;

@Catch(TemplateNotFoundError, InvalidTemplateError, ImageRefusedError)
export class DomainExceptionFilter implements ExceptionFilter<DomainError> {
  private readonly logger = new Logger(DomainExceptionFilter.name);

  catch(error: DomainError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const status = this.status(error);
    if (status >= 500) this.logger.error(error.message, error.stack);
    response.status(status).json({
      statusCode: status,
      code: error.code,
      message:
        error instanceof InvalidTemplateError
          ? 'This card cannot be rendered'
          : error.message,
      ...(error instanceof ImageRefusedError ? { reason: error.reason } : {}),
    });
  }

  private status(error: DomainError): number {
    if (error instanceof TemplateNotFoundError) return HttpStatus.NOT_FOUND;
    if (error instanceof ImageRefusedError)
      return HttpStatus.UNPROCESSABLE_ENTITY;
    return HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
