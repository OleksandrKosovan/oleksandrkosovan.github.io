import type { APIRoute } from 'astro';
import { site } from '../site';

const bots = ['*', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'CCBot'];

export const GET: APIRoute = () =>
  new Response(`${bots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`);
