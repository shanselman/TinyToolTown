export interface CatalogTool {
  slug: string;
  name: string;
  tagline: string;
  authors: { name: string; github: string }[];
  tags: string[];
  language?: string;
  license?: string;
  dateAdded: string;
  githubUrl?: string;
  websiteUrl?: string;
}

type Field =
  | { type: 'string'; description: string; minLength: number; maxLength: number }
  | { type: 'integer'; description: string; minimum: number; maximum: number };

interface ToolDefinition {
  name: string;
  description: string;
  annotations: { readOnlyHint: true; untrustedContentHint: true };
  inputSchema: {
    type: 'object';
    properties: Record<string, Field>;
    required: string[];
    additionalProperties: false;
  };
  execute: (input?: unknown, context?: { signal?: AbortSignal }) => Promise<string>;
}

export interface WebMCPContext {
  registerTool(tool: ToolDefinition, options: { signal: AbortSignal }): unknown;
  waitForToolsUntil?(ready: Promise<unknown>): void;
}

const maxResponse = 4_000;
const text = (description: string): Field => ({ type: 'string', description, minLength: 1, maxLength: 200 });
const pagination = {
  limit: { type: 'integer', description: 'Maximum results per page (default 5).', minimum: 1, maximum: 10 },
  offset: { type: 'integer', description: 'Use nextOffset from the previous page with the same filters.', minimum: 0, maximum: Number.MAX_SAFE_INTEGER },
} satisfies Record<string, Field>;

const errorResult = (code: string, message: string) => JSON.stringify({ ok: false, error: { code, message } });
const normalize = (value: string) => value.trim().toLowerCase();

function page<T>(items: T[], { limit = 5, offset = 0 }: { limit?: number; offset?: number }) {
  for (let count = Math.min(limit, Math.max(0, items.length - offset)); count >= 0; count--) {
    const end = offset + count;
    if (count === 0 && end < items.length) break;
    const result = JSON.stringify({
      ok: true,
      items: items.slice(offset, end),
      total: items.length,
      hasMore: end < items.length,
      nextOffset: end < items.length ? end : null,
    });
    if (result.length <= maxResponse) return result;
  }
  return errorResult('RESPONSE_TOO_LARGE', 'A catalog entry is too large to return.');
}

function validate(input: unknown, fields: Record<string, Field>, required: string[]) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'Input must be an object.';
  const values: Record<string, string | number> = Object.create(null);
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(fields, key)) return `Unexpected field: ${key.slice(0, 100)}.`;
    const field = fields[key];
    if (field.type === 'string') {
      if (typeof value !== 'string' || !value.trim() || value.length > field.maxLength) {
        return `${key} must be a non-blank string of at most ${field.maxLength} characters.`;
      }
      values[key] = normalize(value);
    } else {
      if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < field.minimum || value > field.maximum) {
        return `${key} must be an integer between ${field.minimum} and ${field.maximum}.`;
      }
      values[key] = value;
    }
  }
  for (const key of required) {
    if (!Object.hasOwn(values, key)) return `${key} is required.`;
  }
  return values;
}

function waitForCatalog(load: Promise<CatalogTool[]>, signal?: AbortSignal) {
  if (!signal) return load;
  return new Promise<CatalogTool[]>((resolve, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener('abort', abort, { once: true });
    load.then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
  });
}

export async function registerWebMCPTools(api: WebMCPContext, base: string) {
  const basePath = `${base.replace(/\/+$/, '')}/`;
  const catalogUrl = new URL(`${basePath}webmcp/index.json`, location.origin);
  let catalog: Promise<CatalogTool[]> | undefined;

  function loadCatalog() {
    catalog ??= fetch(catalogUrl, { credentials: 'omit', redirect: 'error' }).then(async response => {
      if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`);
      const data: CatalogTool[] = await response.json();
      if (!Array.isArray(data)) throw new Error('Expected a catalog array');
      return data;
    }).catch(error => {
      catalog = undefined;
      throw error;
    });
    return catalog;
  }

  function tool(
    name: string,
    description: string,
    properties: Record<string, Field>,
    required: string[],
    run: (tools: CatalogTool[], input: Record<string, string | number>) => string,
  ): ToolDefinition {
    return {
      name,
      description,
      annotations: { readOnlyHint: true, untrustedContentHint: true },
      inputSchema: { type: 'object', properties, required, additionalProperties: false },
      async execute(input = {}, { signal } = {}) {
        signal?.throwIfAborted();
        const values = validate(input, properties, required);
        if (typeof values === 'string') return errorResult('INVALID_INPUT', values);
        let tools: CatalogTool[];
        try {
          tools = await waitForCatalog(loadCatalog(), signal);
        } catch (error) {
          signal?.throwIfAborted();
          console.error('Tiny Tool Town WebMCP catalog failed to load', error);
          return errorResult('CATALOG_UNAVAILABLE', 'The public catalog could not be loaded. Try again.');
        }
        signal?.throwIfAborted();
        return run(tools, values);
      },
    };
  }

  const toolUrl = (slug: string) => new URL(`${basePath}tools/${encodeURIComponent(slug)}/`, catalogUrl).href;
  const pageOptions = (input: Record<string, string | number>) => ({
    limit: typeof input.limit === 'number' ? input.limit : undefined,
    offset: typeof input.offset === 'number' ? input.offset : undefined,
  });
  const definitions = [
    tool('search-tools', 'Find public Tiny Tool Town listings, newest added first. Returns slugs for get-tool.', {
      query: text('Words matched across listing names, taglines, tags, languages, and authors.'),
      tag: text('Exact tag; use list-tags to discover values.'),
      language: text('Exact programming language, such as C# or Python.'),
      author: text('Exact GitHub handle, optionally prefixed with @.'),
      ...pagination,
    }, [], (tools, input) => {
      const words = typeof input.query === 'string' ? input.query.split(/\s+/) : [];
      const author = typeof input.author === 'string' ? input.author.replace(/^@/, '') : undefined;
      const matches = tools.filter(tool => {
        if (input.tag !== undefined && !tool.tags.includes(String(input.tag))) return false;
        if (input.language !== undefined && normalize(tool.language ?? '') !== input.language) return false;
        if (author !== undefined && !tool.authors.some(entry => entry.github === author)) return false;
        const searchable = [
          tool.name, tool.tagline, tool.language ?? '', ...tool.tags,
          ...tool.authors.flatMap(entry => [entry.name, entry.github]),
        ].map(normalize);
        return words.every(word => searchable.some(value => value.includes(word)));
      });
      return page(matches.map(({ slug, name, tagline, language }) => ({
        slug, name, tagline, language, url: toolUrl(slug),
      })), pageOptions(input));
    }),
    tool('get-tool', 'Get a public listing by its exact slug, including authors, tags, and published links.', {
      slug: text('The slug returned by search-tools or found in /tools/<slug>/.'),
    }, ['slug'], (tools, input) => {
      const match = tools.find(tool => tool.slug === input.slug);
      if (!match) return errorResult('NOT_FOUND', 'No public listing has that slug.');
      const result = JSON.stringify({ ok: true, tool: { ...match, url: toolUrl(match.slug) } });
      return result.length <= maxResponse ? result : errorResult('RESPONSE_TOO_LARGE', 'This listing is too large to return.');
    }),
    tool('list-tags', 'List public directory tags and their listing counts, most-used first.', {
      query: text('Optional substring of the tag name.'),
      ...pagination,
    }, [], (tools, input) => {
      const counts = new Map<string, number>();
      for (const tool of tools) {
        for (const tag of tool.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
      return page([...counts].filter(([tag]) => typeof input.query !== 'string' || tag.includes(input.query))
        .sort(([a, aCount], [b, bCount]) => bCount - aCount || a.localeCompare(b))
        .map(([tag, count]) => ({ tag, count })), pageOptions(input));
    }),
  ];

  const registration = new AbortController();
  try {
    for (const definition of definitions) await api.registerTool(definition, { signal: registration.signal });
  } catch (error) {
    registration.abort();
    throw error;
  }
}
