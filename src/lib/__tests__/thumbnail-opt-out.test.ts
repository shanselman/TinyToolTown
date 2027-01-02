import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';
import { expect, it, vi } from 'vitest';

it('imports an opted-out submission without looking up or persisting any thumbnail source', async () => {
  const workflow = readFileSync('.github/workflows/batch-approve.yml', 'utf8');
  const script = workflow.split('          script: |')[1].split('      - name: Write summary')[0];
  const files = new Map<string, string>();
  const listComments = vi.fn(async () => ({ data: [{ body: '![preview](https://example.com/comment.png)' }] }));
  const fetchImage = vi.fn(async () => new Response(null, { status: 404 }));
  const issue = {
    number: 1,
    labels: [{ name: 'skip-thumbnail' }],
    body: [
      '### Tool Name\n\nExample tool',
      '### One-line description\n\nExample tagline',
      '### Tell us about your tool\n\nExample description',
      '### GitHub Repository URL\n\nhttps://github.com/example/tool',
      '### Thumbnail image URL (optional)\n\nhttps://example.com/submitted.png',
      '### Your Name\n\nExample author',
      '### Your GitHub Username\n\nexample',
    ].join('\n\n'),
  };
  const require = createRequire(import.meta.url);
  await runInNewContext(`(async () => {${script}\n})()`, {
    require: (id: string) => {
      if (id === 'fs') {
        return {
          existsSync: (file: string) => files.has(file),
          mkdirSync: vi.fn(),
          writeFileSync: (file: string, content: string) => files.set(file, content),
        };
      }
      if (id === 'child_process') {
        return {
          execFileSync: (_command: string, args: string[]) => {
            if (args[0] === 'diff') throw new Error('Changes staged');
            return '';
          },
        };
      }
      return require(id);
    },
    process: { env: { GITHUB_WORKSPACE: process.cwd() } },
    context: { repo: { owner: 'example', repo: 'directory' } },
    core: { getInput: () => '', warning: vi.fn() },
    github: {
      paginate: async () => [issue],
      rest: {
        issues: { getLabel: vi.fn(), listComments, createComment: vi.fn(), update: vi.fn(), removeLabel: vi.fn() },
        repos: { get: async () => ({ data: { private: false } }) },
        actions: { createWorkflowDispatch: vi.fn() },
      },
    },
    fetch: fetchImage,
  });

  const listing = files.get('src/content/tools/example-tool.md');
  expect(listing).toContain('skip_thumbnail: true');
  expect(listing).not.toMatch(/^thumbnail(?:_source)?:/m);
  expect(listComments).not.toHaveBeenCalled();
  expect(fetchImage).not.toHaveBeenCalled();
});

it.each(['fetch-thumbnails.mjs', 'backfill-missing-thumbnails.mjs'])('%s leaves an opted-out listing alone', (script) => {
  const root = mkdtempSync(path.join(tmpdir(), 'ttt-thumbnail-test-'));
  try {
    const tools = path.join(root, 'src/content/tools');
    const thumbs = path.join(root, 'public/thumbnails');
    mkdirSync(tools, { recursive: true });
    mkdirSync(thumbs, { recursive: true });
    const listing = path.join(tools, 'example-tool.md');
    const original = '---\r\ngithub_url: "https://github.com/example/tool"\r\nthumbnail_source: "https://example.com/preview.png"\r\nskip_thumbnail: true\r\n---\r\n';
    writeFileSync(listing, original);
    const scriptUrl = pathToFileURL(path.resolve('scripts', script)).href;
    const output = execFileSync(process.execPath, ['--input-type=module', '--eval', `
      globalThis.fetch = async (url) => {
        console.log('Unexpected request:', url);
        return new Response(null, { status: 404 });
      };
      await import(${JSON.stringify(scriptUrl)});
    `], { cwd: root, env: { ...process.env, GH_TOKEN: 'test' }, encoding: 'utf8' });

    expect(output).not.toContain('Unexpected request:');
    expect(readFileSync(listing, 'utf8')).toBe(original);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
