import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../lib/blog';
import { site } from '../site';

export const GET: APIRoute = async () =>
  rss({
    title: `${site.name} – Blog`,
    description: 'Essays, paper reviews and short notes on AI, information manipulation and evidence-based research.',
    site: site.url,
    items: (await getPosts()).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: postUrl(p) })),
  });
