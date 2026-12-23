// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Static site, deployed on Vercel. URLs keep the trailing-slash form the
// old Jekyll site used (/projects/home-field-advantage/), so existing links still work.
export default defineConfig({
  site: 'https://hamptonabbott.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Keep line-break whitespace between text and inline tags, so words
  // don't run together ("from<strong>6.0%" rendered as "from6.0%").
  compressHTML: false,
  // Render $...$ and $$...$$ in the Markdown reports as typeset math (KaTeX).
  markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }) },
});
