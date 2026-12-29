import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oleksandrkosovan.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    // Redirect stubs for the old *.html addresses do not belong in the sitemap.
    sitemap({ filter: (page) => !page.endsWith('.html') && !page.endsWith('.html/') }),
  ],
  markdown: { syntaxHighlight: false },
});
