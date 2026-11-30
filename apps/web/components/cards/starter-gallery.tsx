import { startFromTemplate } from '@/app/dashboard/actions';
import { Board } from '@/components/brand/board';
import { CardThumbnail } from '@/components/cards/card-thumbnail';
import { Button } from '@/components/ui/button';
import type { Starter } from '@/types/starter.types';

export function StarterGallery({ starters }: { starters: readonly Starter[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {starters.map((starter) => (
        <li key={starter.id} className="group flex flex-col gap-3">
          <Board>
            <CardThumbnail
              scene={starter.scene}
              label={`${starter.name} template`}
              className="rounded-none"
            />
          </Board>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-medium">{starter.name}</h3>
              <p className="text-xs text-muted-foreground">{starter.description}</p>
            </div>
            <form action={startFromTemplate.bind(null, starter.id)}>
              <Button type="submit" size="sm" variant="outline">
                Use this template
              </Button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
