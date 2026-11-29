import type { StoredObject } from '../../src/types/storage.types.js';

export class InMemoryStorage {
  readonly objects = new Map<string, Buffer>();

  get(bucket: string, key: string): Promise<Buffer | null> {
    return Promise.resolve(this.objects.get(`${bucket}/${key}`) ?? null);
  }

  put(bucket: string, key: string, object: StoredObject): Promise<void> {
    this.objects.set(`${bucket}/${key}`, object.body);
    return Promise.resolve();
  }

  onApplicationShutdown(): void {}
}
