import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../lib/blog';
import { absolute, papers } from '../lib/papers';
import { nav, profiles, scopus, site } from '../site';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const parts = [
    `# ${site.name}`,
    `> ${site.bio}`,
    '## Publications',
    papers
      .map((p) => `- [${p.title}](${p.page ? `${absolute(p.page)}index.md` : p.links[0].url}): ${p.authors.join(', ')}. ${p.venue}, ${p.year}. ${p.links.map((l) => `[${l.label}](${absolute(l.url)})`).join(', ')}`)
      .join('\n'),
    '## Pages',
    [...nav, { label: 'Blog', href: '/blog/' }].map((n) => `- [${n.label}](${absolute(n.href)})`).join('\n') +
      `\n- [All publications with BibTeX](${absolute('/llms-full.txt')})`,
  ];
  if (posts.length) parts.push('## Blog posts', posts.map((p) => `- [${p.data.title}](${absolute(postUrl(p))}): ${p.data.description}`).join('\n'));
  parts.push('## Profiles', [...profiles, { label: 'Scopus', url: scopus }].map((p) => `- [${p.label}](${p.url})`).join('\n'));
  return new Response(parts.join('\n\n') + '\n');
};
