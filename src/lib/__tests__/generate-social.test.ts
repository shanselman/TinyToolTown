import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('reuses cards across checkout timestamps and rerenders only changed inputs', () => {
  const root = mkdtempSync(join(process.cwd(), 'node_modules', '.ttt-social-test-'));
  try {
    for (const dir of ['scripts', 'src/lib', 'src/content/tools']) {
      mkdirSync(join(root, dir), { recursive: true });
    }
    for (const file of ['package.json', 'scripts/generate-social.mjs', 'scripts/social-card.mjs', 'src/lib/author-utils.js']) {
      copyFileSync(file, join(root, file));
    }
    const tool = (name: string) => `---\nname: "${name}"\nauthor: "Example"\nauthor_github: "example"\n---\nExample tool.\n`;
    const first = join(root, 'src/content/tools/first.md');
    const second = join(root, 'src/content/tools/second.md');
    writeFileSync(first, tool('First tool'));
    writeFileSync(second, tool('Second tool'));
    const generate = () => execFileSync(process.execPath, ['scripts/generate-social.mjs', '--prune'], {
      cwd: root,
      env: { ...process.env, SOCIAL_CACHE_MANIFEST: join(root, 'manifest.json') },
      encoding: 'utf8',
    });
    const fresh = generate();
    expect(fresh).toContain('Social cards: 2 generated');
    expect(fresh).toContain('Author cards: 1 generated');

    const newCheckoutTime = new Date(Date.now() + 60_000);
    utimesSync(first, newCheckoutTime, newCheckoutTime);
    utimesSync(second, newCheckoutTime, newCheckoutTime);
    const unchanged = generate();
    expect(unchanged).toContain('Social cards: 0 generated, 2 up-to-date');
    expect(unchanged).toContain('Author cards: 0 generated, 1 up-to-date');

    writeFileSync(first, tool('First tool revised'));
    const changed = generate();
    expect(changed).toContain('Social cards: 1 generated, 1 up-to-date');
    expect(changed).toContain('Author cards: 0 generated, 1 up-to-date');

    rmSync(first);
    const removed = generate();
    expect(removed).toContain('Social cards: 0 generated, 1 up-to-date, 0 failed, 1 pruned');
    expect(removed).toContain('Author cards: 1 generated');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}, 20_000);
