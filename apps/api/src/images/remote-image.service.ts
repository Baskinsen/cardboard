import { isIP } from 'node:net';
import { Injectable, type OnApplicationShutdown } from '@nestjs/common';
import { Agent, fetch } from 'undici';
import {
  ALLOWED_IMAGE_TYPES,
  IMAGE_FETCH_TIMEOUT_MS,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_REDIRECTS,
} from '../common/constants/image.constants.js';
import { BlockedAddressError } from '../common/errors/blocked-address.error.js';
import { ImageRefusedError } from '../common/errors/image-refused.error.js';
import { isPublicAddress, publicOnlyLookup } from '../utils/address.util.js';

@Injectable()
export class RemoteImageService implements OnApplicationShutdown {
  private readonly agent = new Agent({
    connect: { lookup: publicOnlyLookup, timeout: IMAGE_FETCH_TIMEOUT_MS },
  });

  async fetch(source: string): Promise<Buffer> {
    const signal = AbortSignal.timeout(IMAGE_FETCH_TIMEOUT_MS);
    let url = this.parse(source);
    for (let hop = 0; hop <= MAX_IMAGE_REDIRECTS; hop++) {
      this.assertAllowed(url);
      const response = await this.request(url, signal);
      const location = response.headers.get('location');
      if (response.status >= 300 && response.status < 400 && location) {
        await response.body?.cancel();
        url = this.parse(new URL(location, url).toString());
        continue;
      }
      if (!response.ok) {
        await response.body?.cancel();
        throw new ImageRefusedError(
          'bad-status',
          `Image request returned ${response.status}`,
        );
      }
      const type = response.headers.get('content-type')?.split(';')[0]?.trim();
      if (!type || !ALLOWED_IMAGE_TYPES.includes(type)) {
        await response.body?.cancel();
        throw new ImageRefusedError(
          'not-an-image',
          `Expected an image, got ${type ?? 'no content type'}`,
        );
      }
      return this.readLimited(response.body, signal);
    }
    throw new ImageRefusedError(
      'too-many-redirects',
      `More than ${MAX_IMAGE_REDIRECTS} redirects`,
    );
  }

  onApplicationShutdown(): Promise<void> {
    return this.agent.close();
  }

  private parse(source: string): URL {
    try {
      return new URL(source);
    } catch (error) {
      throw new ImageRefusedError('invalid-url', 'Image link is not a URL', {
        cause: error,
      });
    }
  }

  private assertAllowed(url: URL): void {
    if (url.protocol !== 'https:') {
      throw new ImageRefusedError('not-https', 'Image links must use https');
    }
    if (url.port !== '' || url.username !== '' || url.password !== '') {
      throw new ImageRefusedError(
        'blocked-address',
        'Image links cannot set a port or credentials',
      );
    }
    const host = url.hostname.replace(/^\[|\]$/g, '');
    if (isIP(host) !== 0 && !isPublicAddress(host)) {
      throw new ImageRefusedError(
        'blocked-address',
        `${host} is not a public address`,
      );
    }
  }

  private async request(url: URL, signal: AbortSignal) {
    try {
      return await fetch(url, {
        dispatcher: this.agent,
        redirect: 'manual',
        signal,
        headers: { accept: ALLOWED_IMAGE_TYPES.join(', ') },
      });
    } catch (error) {
      throw this.translate(error);
    }
  }

  private async readLimited(
    body: ReadableStream<Uint8Array> | null,
    signal: AbortSignal,
  ): Promise<Buffer> {
    if (!body) throw new ImageRefusedError('unreadable', 'Image had no body');
    const chunks: Uint8Array[] = [];
    let size = 0;
    try {
      for await (const chunk of body) {
        size += chunk.byteLength;
        if (size > MAX_IMAGE_BYTES) {
          throw new ImageRefusedError(
            'too-large',
            `Images must be ${MAX_IMAGE_BYTES / 1024 / 1024} MB or smaller`,
          );
        }
        chunks.push(chunk);
      }
    } catch (error) {
      if (error instanceof ImageRefusedError) throw error;
      throw this.translate(error, signal);
    }
    return Buffer.concat(chunks);
  }

  private translate(error: unknown, signal?: AbortSignal): ImageRefusedError {
    if (signal?.aborted || isTimeout(error)) {
      return new ImageRefusedError('timeout', 'Image took too long to load', {
        cause: error,
      });
    }
    if (causedByBlockedAddress(error)) {
      return new ImageRefusedError(
        'blocked-address',
        'Image host is not a public address',
        { cause: error },
      );
    }
    return new ImageRefusedError('unreadable', 'Image could not be fetched', {
      cause: error,
    });
  }
}

function isTimeout(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === 'TimeoutError' || error.name === 'AbortError')
  );
}

function causedByBlockedAddress(error: unknown): boolean {
  let current: unknown = error;
  for (let depth = 0; depth < 5; depth++) {
    if (current instanceof BlockedAddressError) return true;
    if (!(current instanceof Error)) return false;
    current = current.cause;
  }
  return false;
}
