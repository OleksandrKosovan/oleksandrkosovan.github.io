import type { APIRoute } from 'astro';
import { papers, type Paper } from '../../../lib/papers';
import { paperMarkdown } from '../../../lib/markdown';

export const getStaticPaths = () =>
  papers.filter((p) => p.page).map((paper) => ({ params: { slug: `${paper.key}-${paper.year}` }, props: { paper } }));

export const GET: APIRoute = ({ props }) => new Response(paperMarkdown(props.paper as Paper));
