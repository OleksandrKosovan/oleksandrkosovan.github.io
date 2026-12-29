import { paperExtras, paperPages } from '../data/paper-pages';
import { absolute, plain, type Paper } from './papers';

/** Markdown version of a paper: used for …/index.md and llms-full.txt. */
export function paperMarkdown(p: Paper, level = 1) {
  const h = '#'.repeat(level);
  const page = paperPages[p.key];
  const extra = paperExtras[p.key];
  const links = page?.links ?? [...p.links, ...(extra?.links ?? [])];
  const out = [
    `${h} ${p.title}`,
    `- Authors: ${p.authors.join(', ')}\n- Venue: ${p.venue}\n- Year: ${p.year}${p.fields.doi ? `\n- DOI: https://doi.org/${p.fields.doi}` : ''}\n- Page: ${absolute(p.page)}`,
    links.map((l) => `- [${l.label}](${absolute(l.url)})`).join('\n'),
  ];
  if (p.fields.x_abstract) out.push(`${h}# Abstract`, plain(p.fields.x_abstract));
  if (page)
    out.push(
      `${h}# Summary`,
      ...page.summary,
      `${h}# Key findings`,
      page.findings.map((f) => `- ${f.value} ${f.text}`).join('\n'),
      `${h}# Method`,
      page.method.map((m, i) => `${i + 1}. ${m.title}. ${m.text}`).join('\n'),
      `${h}# Talks & coverage`,
      page.coverage.map((c) => `- ${c.title}. ${c.note}. [${c.link.label}](${c.link.url})`).join('\n'),
    );
  if (extra?.section) out.push(`${h}# ${extra.section.title}`, extra.section.text);
  out.push(`${h}# How to cite`, plain(page?.citation ?? p.fields.x_citation));
  if (p.bibtex) out.push('```bibtex\n' + p.bibtex + '\n```');
  return out.join('\n\n') + '\n';
}
