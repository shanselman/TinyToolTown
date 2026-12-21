import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getToolAuthors, slugForTool } from '../../lib/authors';
import type { CatalogTool } from '../../lib/webmcp';

function publicLink(value?: string) {
  return value && /^https?:\/\//i.test(value) ? value : undefined;
}

export const GET: APIRoute = async () => {
  const tools: CatalogTool[] = (await getCollection('tools')).map(tool => {
    const data = tool.data;
    return {
      slug: slugForTool(tool),
      name: data.name,
      tagline: data.tagline,
      authors: getToolAuthors(data),
      tags: [...new Set(data.tags.map(tag => tag.toLowerCase()))],
      language: data.language,
      license: data.license,
      dateAdded: data.date_added,
      githubUrl: publicLink(data.github_url),
      websiteUrl: publicLink(data.website_url),
    };
  });
  tools.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || a.slug.localeCompare(b.slug));

  return new Response(JSON.stringify(tools), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
