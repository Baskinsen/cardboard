const CORNERS = [
  'left-0 top-0 -translate-x-full -translate-y-full border-r border-b',
  'right-0 top-0 translate-x-full -translate-y-full border-l border-b',
  'right-0 bottom-0 translate-x-full translate-y-full border-l border-t',
  'left-0 bottom-0 -translate-x-full translate-y-full border-r border-t',
] as const;

export function CropMarks() {
  return (
    <>
      {CORNERS.map((corner) => (
        <span
          key={corner}
          aria-hidden
          className={`pointer-events-none absolute size-4 border-foreground/25 ${corner}`}
        />
      ))}
    </>
  );
}
