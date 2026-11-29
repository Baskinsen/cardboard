import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createViewUrl } from '@/lib/storage';
import { findUploadKey } from '@/lib/uploads';

export async function GET(_request: Request, { params }: RouteContext<'/uploads/[id]'>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return new NextResponse(null, { status: 401 });

  const { id } = await params;
  const key = await findUploadKey(session.user.id, id);
  if (!key) return new NextResponse(null, { status: 404 });

  const response = NextResponse.redirect(await createViewUrl(key), 307);
  response.headers.set('Cache-Control', 'private, max-age=300');
  return response;
}
