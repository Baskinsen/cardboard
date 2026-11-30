import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Guide } from '@/types/docs.types';
import { CodeBlock } from './code-block';

export function GuideTabs({ guides, label }: { guides: readonly Guide[]; label: string }) {
  const [first] = guides;
  if (!first) return null;
  return (
    <Tabs defaultValue={first.id} className="gap-4">
      <TabsList aria-label={label} className="h-auto w-full flex-wrap justify-start">
        {guides.map((guide) => (
          <TabsTrigger key={guide.id} value={guide.id} className="flex-none px-2.5 py-1">
            {guide.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {guides.map((guide) => (
        <TabsContent key={guide.id} value={guide.id} className="flex flex-col gap-3">
          {guide.note ? <p>{guide.note}</p> : null}
          {guide.files.map((file) => (
            <CodeBlock key={file.name} name={file.name}>
              {file.code}
            </CodeBlock>
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
}
