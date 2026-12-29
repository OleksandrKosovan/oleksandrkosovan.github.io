# oleksandrkosovan.github.io

Personal academic portfolio site for Oleksandr Kosovan, hosted on GitHub Pages.

Live at: https://oleksandrkosovan.github.io

Built with [Astro](https://astro.build) into static HTML. GitHub Actions checks, builds and deploys every push to `main`.

## Run locally

Needs Node.js 22.12 or newer.

```bash
npm install      # once
npm run dev      # http://localhost:4321, updates as you edit
```

`npm run check` type-checks the project, `npm run build` writes the finished site to `dist/`.

## Where to edit

| What | File |
| --- | --- |
| Publications | `src/data/papers.bib` (Research page, a page for every paper with its abstract, links and BibTeX, `llms.txt`, `llms-full.txt`) |
| Full paper page: summary, findings, method (now only `rwfork`); extra links and a section on a paper page (`paperExtras`) | `src/data/paper-pages.ts` |
| Talks | `src/data/talks.json`; photos go in `src/assets/talks/` and are named in `photo` (`position` sets the crop; `background` shows the image whole on that color, for banners) |
| Latest publication and talk on the home page | nothing to edit: the first entries of `papers.bib` and `talks.json` |
| Experience and academic service | `src/data/experience.json` |
| Courses and students | `src/data/teaching.ts` |
| Press coverage and videos | `src/data/press.ts`; awards are in `src/pages/press.astro` |
| Home page | `src/pages/index.astro` |
| Menu, profile links, analytics ID, verification tokens | `src/site.ts` |
| Colours and shared styles | `src/styles/global.css` |

Newest entries go first. Images live in `src/assets/` and are converted to WebP during the build; PDFs live in `public/pdf/`.

## Add a blog post

Create `src/content/blog/<address>.md`; it is published at `/blog/<address>/`. While there are no posts, the blog shows its empty page.

```markdown
---
title: Title of the post
description: About 150 characters for the list, search results and previews.
date: 2027-01-15
type: Essay            # Essay, Review or Note
cover: ./cover.jpg     # optional, next to the .md file
coverAlt: What the picture shows
coverCaption: Optional caption
topics: [AI evaluation]
papers: [rwfork]       # optional, keys from papers.bib
draft: true            # remove to publish
---

Text in Markdown. Footnotes work too.[^1]

[^1]: Source.
```

## Old addresses

Pages of the previous site (`/publications.html` and others) forward to the new ones. The list is `oldPages` in `src/site.ts`.

## License

This template is open source, licensed under the [MIT License](LICENSE). Feel free to fork and adapt it — just swap in your own content and assets.
