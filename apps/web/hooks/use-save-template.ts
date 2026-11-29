import { useState, useTransition } from 'react';
import { saveTemplate } from '@/app/editor/actions';
import { useEditorStoreApi } from '@/hooks/use-editor-store';

export function useSaveTemplate() {
  const store = useEditorStoreApi();
  const [saving, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const save = () =>
    startTransition(async () => {
      const { templateId, name, scene } = store.getState();
      const result = await saveTemplate({ templateId, name, scene });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setError(null);
      store.getState().markSaved(result.templateId, scene, name);
      if (templateId !== result.templateId) {
        window.history.replaceState(null, '', `/editor/${result.templateId}`);
      }
    });

  return { save, saving, error };
}
