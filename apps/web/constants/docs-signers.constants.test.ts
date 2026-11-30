import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildCardUrl } from 'cardboard-url';
import { afterAll, describe, expect, it } from 'vitest';
import type { SignerLanguage } from '@/types/docs.types';
import { SIGNERS } from './docs-signers.constants';

interface Runner {
  readonly file: string;
  readonly probe: readonly [string, ...string[]];
  readonly command: (path: string) => readonly [string, ...string[]];
  readonly source: (signer: string) => string;
}

const PYTHON_MAIN = String.raw`
import sys
lines = sys.stdin.buffer.read().decode("utf-8").split("\n")
print(card_url(lines[0], dict(zip(lines[2::2], lines[3::2])), lines[1]))
`;

const RUBY_MAIN = String.raw`
lines = STDIN.read.force_encoding("UTF-8").split("\n", -1)
puts CardboardUrl.build(lines[0], lines[2..].each_slice(2).to_h, lines[1])
`;

const PHP_MAIN = String.raw`
$lines = explode("\n", stream_get_contents(STDIN));
$fields = [];
for ($i = 2; $i + 1 < count($lines); $i += 2) {
    $fields[$lines[$i]] = $lines[$i + 1];
}
echo cardboard_url($lines[0], $fields, $lines[1]), "\n";
`;

const GO_MAIN = String.raw`
func main() {
	input, _ := io.ReadAll(os.Stdin)
	lines := strings.Split(string(input), "\n")
	fields := map[string]string{}
	for i := 2; i+1 < len(lines); i += 2 {
		fields[lines[i]] = lines[i+1]
	}
	fmt.Println(CardURL(lines[0], fields, lines[1]))
}
`;

const JAVA_MAIN = String.raw`
    public static void main(String[] args) throws Exception {
        String[] lines = new String(System.in.readAllBytes(), StandardCharsets.UTF_8).split("\n", -1);
        Map<String, String> fields = new java.util.HashMap<>();
        for (int i = 2; i + 1 < lines.length; i += 2) fields.put(lines[i], lines[i + 1]);
        System.out.println(build(lines[0], fields, lines[1]));
    }
}
`;

const RUNNERS: Readonly<Record<SignerLanguage, Runner>> = {
  python: {
    file: 'card.py',
    probe: ['python3', '--version'],
    command: (path) => ['python3', '-I', path],
    source: (signer) => signer + PYTHON_MAIN,
  },
  ruby: {
    file: 'card.rb',
    probe: ['ruby', '--version'],
    command: (path) => ['ruby', path],
    source: (signer) => signer + RUBY_MAIN,
  },
  php: {
    file: 'card.php',
    probe: ['php', '--version'],
    command: (path) => ['php', path],
    source: (signer) => signer + PHP_MAIN,
  },
  go: {
    file: 'card.go',
    probe: ['go', 'version'],
    command: (path) => ['go', 'run', path],
    source: (signer) =>
      signer.replace('package cardboard\n', 'package main\n\nimport (\n\t"io"\n\t"os"\n)\n') +
      GO_MAIN,
  },
  java: {
    file: 'CardboardUrl.java',
    probe: ['java', '-version'],
    command: (path) => ['java', path],
    source: (signer) => signer.trimEnd().replace(/}$/, '') + JAVA_MAIN,
  },
};

const TEMPLATE_ID = '816f0e3c-931e-4106-bc86-49d8d86cbd11';
const SECRET = 'a-signing-key-from-the-dashboard';

const CASES: ReadonlyArray<{ readonly name: string; readonly fields: Record<string, string> }> = [
  {
    name: 'awkward text',
    fields: {
      title: 'How I deployed NestJS on Vercel: 100% free (it’s fun!)',
      date: 'Nov 30, 2026',
      readTime: '6 min read',
      author: 'Ayo & co ~ é/ü + = # ? * 🚀',
    },
  },
  { name: 'no fields', fields: {} },
];

const workDir = mkdtempSync(join(tmpdir(), 'cardboard-signers-'));

afterAll(() => rmSync(workDir, { recursive: true, force: true }));

function installed(probe: Runner['probe']): boolean {
  const [command, ...args] = probe;
  return spawnSync(command, args, { stdio: 'ignore' }).error === undefined;
}

function run(language: SignerLanguage, fields: Record<string, string>): string {
  const runner = RUNNERS[language];
  const dir = join(workDir, language);
  rmSync(dir, { recursive: true, force: true });
  spawnSync('mkdir', ['-p', dir]);
  const path = join(dir, runner.file);
  writeFileSync(path, runner.source(SIGNERS[language]));
  const input = [TEMPLATE_ID, SECRET, ...Object.entries(fields).flat()].join('\n');
  const [command, ...args] = runner.command(path);
  const result = spawnSync(command, args, { input, encoding: 'utf8', cwd: dir });
  if (result.status !== 0) throw new Error(`${language} failed: ${result.stderr}`);
  return result.stdout.trim();
}

describe.each(Object.keys(RUNNERS) as SignerLanguage[])('%s signer in the docs', (language) => {
  const available = installed(RUNNERS[language].probe);
  const required = process.env['CI'] === 'true';

  it.runIf(available || required).each(CASES)(
    'builds the same link as cardboard-url ($name)',
    ({ fields }) => {
      const expected = buildCardUrl({
        baseUrl: 'https://api.cardboard.ayooluwa.me',
        templateId: TEMPLATE_ID,
        secret: SECRET,
        fields,
      });
      expect(run(language, fields)).toBe(expected);
    },
    60_000,
  );
});
