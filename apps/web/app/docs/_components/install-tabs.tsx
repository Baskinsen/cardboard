import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { INSTALL_COMMANDS } from '@/constants/docs-install.constants';
import { CodeBlock } from './code-block';

export function InstallTabs() {
  return (
    <Tabs defaultValue={INSTALL_COMMANDS[0].id} className="gap-3">
      <TabsList aria-label="Package manager" className="h-auto justify-start">
        {INSTALL_COMMANDS.map(({ id }) => (
          <TabsTrigger key={id} value={id} className="flex-none px-2.5 py-1">
            {id}
          </TabsTrigger>
        ))}
      </TabsList>
      {INSTALL_COMMANDS.map(({ id, command }) => (
        <TabsContent key={id} value={id}>
          <CodeBlock>{command}</CodeBlock>
        </TabsContent>
      ))}
    </Tabs>
  );
}
