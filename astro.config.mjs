// @ts-check
import { defineConfig } from 'astro/config';

// Static site, deployed on Vercel. URLs keep the trailing-slash form the
// old Jekyll site used (/projects/home-field-advantage/), so existing links still work.
export default defineConfig({
  site: 'https://hamptonabbott.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
