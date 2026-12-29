import raw from '../data/papers.bib?raw';
import { site } from '../site';
import { arrow } from './arrow';

export interface Paper {
  key: string;
  type: string;
  title: string;
  /** "Given Family", in order */
  authors: string[];
  year: string;
  venue: string;
  fields: Record<string, string>;
  links: { label: string; url: string }[];
  /** The entry without the x_ fields, exactly as written in papers.bib; empty for workshop versions */
  bibtex: string;
  /** Path of the paper's own page */
  page: string;
}

const ACCENTS: Record<string, string> = { "'": '\u0301', '`': '\u0300', '"': '\u0308', '^': '\u0302', '~': '\u0303', c: '\u0327', v: '\u030C' };

/** Decode simple LaTeX accents and braces. Never call this on URLs: "~" and "_" are legal there. */
const text = (s: string) =>
  s
    .replace(/\{?\\(['`"^~]|[cv](?=\{))\{?([A-Za-z])\}?\}?/g, (_, a, l) => (l + ACCENTS[a]).normalize('NFC'))
    .replace(/[{}]/g, '')
    .replace(/--/g, '–')
    .replace(/\s+/g, ' ')
    .trim();

function parse(src: string) {
  const entries: { type: string; key: string; fields: Record<string, string>; bibtex: string }[] = [];
  const head = /^@(\w+)\{([^,\s]+),/gm;
  for (let m; (m = head.exec(src)); ) {
    let i = head.lastIndex;
    const fields: Record<string, string> = {};
    const kept: string[] = [];
    while (true) {
      const f = /\s*,?\s*(\w+)\s*=\s*\{/y;
      f.lastIndex = i;
      const fm = f.exec(src);
      if (!fm) break;
      let depth = 1;
      let j = f.lastIndex;
      for (; depth > 0; j++) {
        if (j >= src.length) throw new Error(`papers.bib: unbalanced braces in ${m[2]}.${fm[1]}`);
        if (src[j] === '{') depth++;
        else if (src[j] === '}') depth--;
      }
      fields[fm[1]] = src.slice(f.lastIndex, j - 1).trim();
      if (!fm[1].startsWith('x_')) kept.push(src.slice(i, j).replace(/^\s*,?\s*/, '  '));
      i = j;
    }
    if (!/^\s*,?\s*\}/.test(src.slice(i))) throw new Error(`papers.bib: cannot read entry ${m[2]} near "${src.slice(i, i + 40)}"`);
    head.lastIndex = i;
    entries.push({ type: m[1], key: m[2], fields, bibtex: `@${m[1]}{${m[2]},\n${kept.join(',\n')}\n}` });
  }
  return entries;
}

export const papers: Paper[] = parse(raw).map(({ type, key, fields, bibtex }) => {
  for (const f of ['title', 'author', 'year', 'x_citation']) if (!fields[f]) throw new Error(`papers.bib: ${key} has no ${f}`);
  return {
    key,
    type,
    fields,
    title: text(fields.title),
    authors: fields.author.split(/\s+and\s+/).map((a) => text(a).split(/,\s*/).reverse().join(' ')),
    year: fields.year,
    venue: text(fields.journal ?? fields.booktitle ?? (fields.eprint ? `arXiv preprint arXiv:${fields.eprint}` : '')),
    links: (fields.x_links ?? '')
      .split('\n')
      .filter((l) => l.includes('->'))
      .map((l) => {
        const at = l.lastIndexOf('->');
        return { label: l.slice(0, at).trim(), url: l.slice(at + 2).trim() };
      }),
    bibtex: fields.x_workshop === 'true' ? '' : bibtex,
    page: `/publications/${key}-${fields.year}/`,
  };
});

export const paperByKey = (key: string) => {
  const p = papers.find((p) => p.key === key);
  if (!p) throw new Error(`No paper "${key}" in papers.bib`);
  return p;
};

/** Personal sites of co-authors, linked wherever their name is shown */
export const authorSites: Record<string, string> = { 'Mykola Trokhymovych': 'https://www.trokhymovych.com/' };

/** In a citation or text (HTML), color my name and link co-authors; names are written as "Given Family" or "Family, G." */
export const markAuthors = (html: string) =>
  [site.name, ...Object.keys(authorSites)].reduce((out, name) => {
    const [given, family] = name.split(' ');
    return out.replace(new RegExp(`${name}|${family}, ${given[0]}\\.`, 'g'), (m) =>
      name === site.name ? `<span class="me">${m}</span>` : `<a href="${authorSites[name]}" target="_blank">${m}${arrow}</a>`);
  }, html);

export const absolute = (url: string) => new URL(url, site.url).href;
export const arxivId = (p: Paper) => p.fields.eprint ?? p.fields.x_eprint;
/** The citation from the Research list (HTML), ending with the DOI or arXiv address */
export const fullCitation = (p: Paper) => {
  const cite = p.fields.x_citation.replace(/(?<!\.)(<\/em>)?$/, '$1.');
  const arxiv = arxivId(p);
  const url = p.fields.doi ? `https://doi.org/${p.fields.doi}` : arxiv && `https://arxiv.org/abs/${arxiv}`;
  return url ? `${cite} ${url}` : cite;
};
export const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
