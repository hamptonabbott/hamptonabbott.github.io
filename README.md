# hamptonabbott.com

Personal portfolio of Hampton Abbott: data, business and sports analytics.

## v2 site (Astro, deployed on Vercel)

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static build into dist/
```

| Where | What |
|---|---|
| `src/pages/index.astro` | Homepage |
| `src/pages/projects/credit-risk.astro` | Credit-Risk case study (hand-built page) |
| `src/pages/projects/teamora.astro` | Teamora: app (Part 2) + Birds of a Feather research (Part 1) |
| `src/pages/projects/fbs-win-probability.astro` | FBS pipeline (full case study due Jan 8–15) |
| `src/pages/projects/[slug].astro` + `src/content/projects/*.md` | Markdown case studies and technical reports |
| `src/data/site.ts` | Links, résumé path, **FBS status switch** (`live` → `complete` on Jan 26) |
| `src/data/caseStudies.ts` | Header, metrics and links for the Markdown case studies |
| `src/styles/` | `base.css` (design system), `home.css`, `case.css`, `prose.css` |
| `public/` | Résumé PDF, images, favicon |
| `vercel.json` | Trailing slashes and redirects for retired URLs |

Unfinished content renders in red italics (`.placeholder`) so it can't ship unnoticed.
Search the code for `placeholder` before launch.

## Legacy Jekyll site

The files at the repo root (`index.html`, `_layouts/`, `_includes/`, `_posts/`, `projects/`, `assets/`, etc.)
are the current GitHub Pages site. They are left untouched on this branch and are not used by the Astro build.
Remove them only after the v2 site is live on Vercel.
