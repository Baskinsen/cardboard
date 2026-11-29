import { headers } from 'next/headers';
import { DEFAULT_TEMPLATE_NAME } from '@/constants/template.constants';
import { auth } from '@/lib/auth';
import { createStarterScene } from '@/lib/editor/starter-scene.util';
import { Editor } from './_components/editor';

export default async function NewCardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  return (
    <Editor
      init={{ templateId: null, name: DEFAULT_TEMPLATE_NAME, scene: createStarterScene() }}
      signedIn={session !== null}
    />
  );
}
