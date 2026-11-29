import { listFields } from '@cardboard/scene/fields';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { createCardLink } from '@/app/editor/upload-actions';
import { useEditorStoreApi } from '@/hooks/use-editor-store';
import { sampleFieldValues } from '@/lib/editor/field-values.util';

export function useCopyCardLink() {
  const store = useEditorStoreApi();
  const [copying, startTransition] = useTransition();

  const copy = () =>
    startTransition(async () => {
      const { templateId, scene, sampleValues } = store.getState();
      if (!templateId) {
        toast.error('Save the card first.');
        return;
      }
      const keys = new Set(listFields(scene).map((field) => field.key));
      const fields = Object.fromEntries(
        Object.entries(sampleFieldValues(sampleValues)).filter(([key]) => keys.has(key)),
      );
      const result = await createCardLink({ templateId, fields });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      await navigator.clipboard.writeText(result.url);
      toast.success('Image link copied', {
        description:
          Object.keys(fields).length > 0
            ? 'It uses the values in Card fields.'
            : 'It uses the text and images on the canvas.',
      });
    });

  return { copy, copying };
}
