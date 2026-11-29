import './support/load-env.js';
import { randomUUID } from 'node:crypto';
import { createDb } from '@cardboard/db/client';
import { signingKeys, templates, users } from '@cardboard/db/schema';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { deriveSigningKey } from '@cardboard/keys/derive';
import { buildCardUrl } from 'cardboard-url';
import { eq } from 'drizzle-orm';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { StorageService } from '../src/storage/storage.service.js';
import { InMemoryStorage } from './support/in-memory-storage.js';

const userId = `e2e-${randomUUID()}`;
const secret = deriveSigningKey(
  process.env['RENDER_SIGNING_SECRET'] ?? '',
  userId,
  1,
);
const templateId = randomUUID();

const scene = {
  version: 2,
  background: { type: 'solid', color: '#0f172a' },
  layers: [
    {
      id: 'title',
      type: 'text',
      x: 80,
      y: 80,
      width: 1040,
      height: 200,
      text: 'Default title',
      field: { key: 'title' },
      fontFamily: 'Inter',
      fontWeight: 700,
      fontSize: 64,
      minFontSize: 32,
      color: '#ffffff',
    },
    {
      id: 'avatar',
      type: 'image',
      x: 80,
      y: 400,
      width: 120,
      height: 120,
      src: '',
      field: { key: 'avatar' },
    },
  ],
};

const signedPath = (fields: Record<string, string>, id = templateId) => {
  const url = new URL(
    buildCardUrl({ baseUrl: 'http://test', templateId: id, secret, fields }),
  );
  return `${url.pathname}${url.search}`;
};

describe('GET /api/card/:templateId', () => {
  const db = createDb(process.env['DATABASE_URL'] ?? '');
  let app: INestApplication<App>;

  beforeAll(async () => {
    await db.insert(users).values({
      id: userId,
      name: 'E2E',
      email: `${userId}@example.test`,
      emailVerified: true,
    });
    await db
      .insert(templates)
      .values({ id: templateId, userId, name: 'E2E card', scene });

    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(StorageService)
      .useValue(new InMemoryStorage())
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    await db.delete(users).where(eq(users.id, userId));
    await db.$client.end();
  });

  it('renders a signed card, then serves it from cache', async () => {
    const path = signedPath({ title: 'Hello from e2e' });

    const first = await request(app.getHttpServer()).get(path).expect(200);
    expect(first.headers['content-type']).toBe('image/png');
    expect(first.headers['x-cache']).toBe('MISS');
    expect(first.headers['cache-control']).toContain('stale-while-revalidate');

    const second = await request(app.getHttpServer()).get(path).expect(200);
    expect(second.headers['x-cache']).toBe('MEMORY');
  });

  it('refuses a URL signed with the server master secret instead of the user key', async () => {
    const url = new URL(
      buildCardUrl({
        baseUrl: 'http://test',
        templateId,
        secret: process.env['RENDER_SIGNING_SECRET'] ?? '',
        fields: { title: 'Hi' },
      }),
    );
    await request(app.getHttpServer())
      .get(`${url.pathname}${url.search}`)
      .expect(403);
  });

  it('stops accepting old links once the user regenerates their key', async () => {
    const path = signedPath({ title: 'Before rotation' });
    await request(app.getHttpServer()).get(path).expect(200);

    await db.insert(signingKeys).values({ userId, version: 2 });
    await request(app.getHttpServer()).get(path).expect(403);
    await db.delete(signingKeys).where(eq(signingKeys.userId, userId));
  });

  it('refuses unsigned, tampered and unsigned-extra URLs with 403', async () => {
    const path = signedPath({ title: 'Hello' });
    const server = app.getHttpServer();

    await request(server)
      .get(`/api/card/${templateId}?title=Hello`)
      .expect(403);
    await request(server).get(path.replace('Hello', 'Hacked')).expect(403);
    await request(server).get(`${path}&extra=1`).expect(403);
  });

  it.each([
    ['https://127.0.0.1/a.png', 'blocked-address'],
    ['https://169.254.169.254/latest/meta-data', 'blocked-address'],
    ['https://localhost/a.png', 'blocked-address'],
    ['https://example.com:8443/a.png', 'blocked-address'],
    ['http://example.com/a.png', 'not-https'],
  ])('refuses the image link %s', async (avatar, reason) => {
    const response = await request(app.getHttpServer())
      .get(signedPath({ title: 'Hi', avatar }))
      .expect(422);
    expect(response.body).toMatchObject({ code: 'IMAGE_REFUSED', reason });
  });

  it('returns 404 for a signed URL to a template that does not exist', async () => {
    await request(app.getHttpServer())
      .get(signedPath({}, randomUUID()))
      .expect(404);
  });

  it('returns 400 when a field is too long', async () => {
    await request(app.getHttpServer())
      .get(signedPath({ title: 'x'.repeat(501) }))
      .expect(400);
  });
});
