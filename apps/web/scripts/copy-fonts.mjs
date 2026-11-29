import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = dirname(
  fileURLToPath(import.meta.resolve('@cardboard/fonts/files/Inter-Regular.ttf')),
);
const target = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'fonts');

await mkdir(target, { recursive: true });
const files = (await readdir(source)).filter((file) => file.endsWith('.ttf'));
await Promise.all(files.map((file) => copyFile(join(source, file), join(target, file))));
