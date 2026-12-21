import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerWebMCPTools, type CatalogTool, type WebMCPContext } from '../webmcp';

const catalog: CatalogTool[] = [
  {
    slug: 'window-keeper', name: 'Window Keeper', tagline: 'Organize desktop panes',
    tags: ['windows', 'productivity'], language: 'C#', dateAdded: '2026-11-02',
    authors: [{ github: 'someone', name: 'Someone' }, { github: 'builder', name: 'The Builder' }],
    githubUrl: 'https://github.com/example/window-keeper',
  },
  {
    slug: 'window-notes', name: 'Window Notes', tagline: 'Save desktop notes',
    tags: ['windows'], language: 'Python', dateAdded: '2026-11-01',
    authors: [{ github: 'builder', name: 'The Builder' }],
  },
];

type Tool = Parameters<WebMCPContext['registerTool']>[0];

async function setup(fetchCatalog = vi.fn(async () => Response.json(catalog))) {
  vi.stubGlobal('location', { origin: 'https://example.test' });
  vi.stubGlobal('fetch', fetchCatalog);
  const tools = new Map<string, Tool>();
  const registerTool = vi.fn((tool: Tool) => tools.set(tool.name, tool));
  await registerWebMCPTools({ registerTool }, '/town/');
  const execute = async (name: string, input?: unknown, signal?: AbortSignal) =>
    JSON.parse(await tools.get(name)!.execute(input, { signal }));
  return { execute, fetchCatalog, tools };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Tiny Tool Town WebMCP', () => {
  it('registers read-only tools without loading data, then shares a base-aware catalog fetch', async () => {
    const { execute, fetchCatalog, tools } = await setup();
    expect(fetchCatalog).not.toHaveBeenCalled();
    expect([...tools.keys()]).toEqual(['search-tools', 'get-tool', 'list-tags']);
    for (const tool of tools.values()) {
      expect(tool.annotations).toEqual({ readOnlyHint: true, untrustedContentHint: true });
    }

    const [search, detail, tags] = await Promise.all([
      execute('search-tools', { query: 'DESKTOP window', tag: 'Windows', language: ' c# ', author: '@BUILDER' }),
      execute('get-tool', { slug: 'window-keeper' }),
      execute('list-tags', { query: 'win' }),
    ]);
    expect(search.items).toMatchObject([{ slug: 'window-keeper', url: 'https://example.test/town/tools/window-keeper/' }]);
    expect(detail.tool).toMatchObject({ githubUrl: catalog[0].githubUrl, authors: catalog[0].authors });
    expect(tags.items).toEqual([{ tag: 'windows', count: 2 }]);
    expect(fetchCatalog).toHaveBeenCalledExactlyOnceWith(
      new URL('https://example.test/town/webmcp/index.json'), { credentials: 'omit', redirect: 'error' },
    );
  });

  it('rejects invalid input without fetching and distinguishes missing listings from empty pages', async () => {
    const { execute, fetchCatalog } = await setup();
    for (const input of [{ limit: 11 }, { offset: 1.5 }, { query: ' ' }, { favorites: true }, null]) {
      expect(await execute('search-tools', input)).toMatchObject({ ok: false, error: { code: 'INVALID_INPUT' } });
    }
    expect(await execute('get-tool', {})).toMatchObject({ error: { code: 'INVALID_INPUT' } });
    expect(fetchCatalog).not.toHaveBeenCalled();
    expect(await execute('get-tool', { slug: 'missing' })).toMatchObject({ error: { code: 'NOT_FOUND' } });
    expect(await execute('search-tools', { offset: 2 })).toEqual({
      ok: true, items: [], total: 2, hasMore: false, nextOffset: null,
    });
  });

  it('bounds response size and advances the cursor by the number actually returned', async () => {
    const { tools } = await setup(vi.fn(async () => Response.json(catalog.map(
      tool => ({ ...tool, tagline: '"'.repeat(1_200) }),
    ))));
    const search = tools.get('search-tools')!;
    const first = await search.execute({ limit: 10 });
    expect(first.length).toBeLessThanOrEqual(4_000);
    expect(JSON.parse(first)).toMatchObject({
      items: [{ slug: 'window-keeper' }], total: 2, hasMore: true, nextOffset: 1,
    });
    expect(JSON.parse(await search.execute({ offset: 1 }))).toMatchObject({
      items: [{ slug: 'window-notes' }], total: 2, hasMore: false, nextOffset: null,
    });
  });

  it('retries failed loads and cancels one waiter without affecting the shared fetch', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    let finish!: (response: Response) => void;
    const fetchCatalog = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockImplementationOnce(() => new Promise<Response>(resolve => { finish = resolve; }));
    const { execute } = await setup(fetchCatalog);
    expect(await execute('search-tools')).toMatchObject({ error: { code: 'CATALOG_UNAVAILABLE' } });

    const controller = new AbortController();
    const cancelled = execute('search-tools', {}, controller.signal);
    const retained = execute('search-tools');
    controller.abort();
    await expect(cancelled).rejects.toMatchObject({ name: 'AbortError' });
    finish(Response.json(catalog));
    expect(await retained).toMatchObject({ ok: true, total: 2 });
    expect(fetchCatalog).toHaveBeenCalledTimes(2);
  });

  it('rolls back earlier registrations if a later tool fails', async () => {
    vi.stubGlobal('location', { origin: 'https://example.test' });
    const registerTool = vi.fn<WebMCPContext['registerTool']>()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('registration failed'));
    await expect(registerWebMCPTools({ registerTool }, '/')).rejects.toThrow('registration failed');
    expect(registerTool.mock.calls[0][1].signal.aborted).toBe(true);
    expect(registerTool).toHaveBeenCalledTimes(2);
  });
});
