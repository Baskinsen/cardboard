import { parseScene } from '@cardboard/scene/parse';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { findTemplate } from '@/lib/templates';
import { Editor } from '../_components/editor';

export default async function EditCardPage({ params }: PageProps<'/editor/[id]'>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect('/');

  const { id } = await params;
  const template = await findTemplate(session.user.id, id);
  if (!template) notFound();

  return (
    <Editor
      init={{ templateId: template.id, name: template.name, scene: parseScene(template.scene) }}
      signedIn
    />
  );
}
