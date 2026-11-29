import { headers } from 'next/headers';
import { DEFAULT_TEMPLATE_NAME } from '@/constants/template.constants';
import { auth } from '@/lib/auth';
import { createStarterScene } from '@/lib/editor/starter-scene.util';
import { findStarter } from '@/lib/starters';
import { Editor } from './_components/editor';

export default async function NewCardPage({ searchParams }: PageProps<'/editor'>) {
  const session = await auth.api.getSession({ headers: await headers() });
  const { starter: starterId } = await searchParams;
  const starter = typeof starterId === 'string' ? findStarter(starterId) : undefined;

  return (
    <Editor
      init={{
        templateId: null,
        name: starter?.name ?? DEFAULT_TEMPLATE_NAME,
        scene: starter?.scene ?? createStarterScene(),
      }}
      signedIn={session !== null}
    />
  );
}
