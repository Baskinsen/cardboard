export function CodeBlock({ children, name }: { children: string; name?: string }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border bg-muted/40">
      {name ? (
        <figcaption className="border-b px-4 py-2 font-mono text-xs text-muted-foreground">
          {name}
        </figcaption>
      ) : null}
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">{children}</pre>
    </figure>
  );
}
