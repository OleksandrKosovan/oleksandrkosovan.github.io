import type { APIRoute } from 'astro';
import { oldPages, site } from '../site';

// GitHub Pages has no server redirects, so every old address stays as a small page that forwards to the new one.
export const getStaticPaths = () => Object.entries(oldPages).map(([old, target]) => ({ params: { old }, props: { target } }));

export const GET: APIRoute = ({ props: { target } }) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page moved – ${site.name}</title><link rel="canonical" href="${site.url}${target.split('#')[0]}"><meta http-equiv="refresh" content="0; url=${target}"></head><body><p>This page has moved to <a href="${target}">${site.url}${target}</a>.</p></body></html>\n`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
