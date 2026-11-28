import { mkdirSync, writeFileSync } from 'node:fs';
import { listFixtures, renderFixture } from './render-node.ts';

const outDir = new URL('../out/', import.meta.url);
mkdirSync(outDir, { recursive: true });

for (const fixture of listFixtures()) {
  const started = performance.now();
  const png = renderFixture(fixture);
  writeFileSync(new URL(`${fixture.name}.png`, outDir), png);
  const ms = (performance.now() - started).toFixed(1);
  process.stdout.write(`${fixture.name}.png  ${(png.length / 1024).toFixed(0)} KB  ${ms} ms\n`);
}
