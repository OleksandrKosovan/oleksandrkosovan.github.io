import type { APIRoute } from 'astro';
import { papers } from '../lib/papers';
import { paperMarkdown } from '../lib/markdown';
import { site } from '../site';

export const GET: APIRoute = () =>
  new Response(`# ${site.name}: all publications\n\n> ${site.bio}\n\n${papers.map((p) => paperMarkdown(p, 2)).join('\n')}`);
