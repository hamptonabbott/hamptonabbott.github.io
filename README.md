# hamptonabbott.com

Personal portfolio of Hampton Abbott: data, business and sports analytics.

**Live site:** https://hamptonabbott.com

Built with [Astro](https://astro.build) and hosted on Vercel. Every merge to `main` publishes the site.

## Run it locally

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static build into dist/
```

## Where things are

| Where | What |
|---|---|
| `src/pages/index.astro` | Homepage |
| `src/pages/projects/` | Project index, case studies and the FBS dashboard |
| `src/pages/projects/[slug].astro` + `src/content/projects/*.md` | Markdown case studies and technical reports |
| `src/data/site.ts` | Links, résumé path and FBS season status |
| `src/data/caseStudies.ts` | Header, metrics and links for the Markdown case studies |
| `src/styles/` | Design system and page styles |
| `public/` | Résumé PDF, images and icons |
| `vercel.json` | Redirects for retired addresses, and caching |

The previous Jekyll version of the site is saved in the `v1-archive` branch.
