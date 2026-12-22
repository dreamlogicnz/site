# dreamlogic.co.nz

The DreamLogic website. Astro static site, deployed on Cloudflare Workers (static assets).

## Where things live

| Change | File |
| --- | --- |
| Any wording, prices, steps, contact email | `src/data/site.ts` |
| The six jobs (home page panels and their own pages) | `src/data/jobs.ts` |
| Home page layout | `src/pages/index.astro`, with bigger pieces in `src/components/` |
| Job pages, IT page | `src/pages/jobs/[slug].astro`, `src/pages/security.astro` |
| Header, slim header, footer | `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro` |
| Copy-and-paste demo in the opening | `src/components/CopyPaste.astro` (words and invoices come from `demo` in `site.ts`) |
| Drawings of the six jobs | `src/components/JobDrawing.astro` |
| Sample findings, data map and monthly report | `src/components/Papers.astro`, `src/components/DataMap.astro` (from `papers` in `site.ts`) |
| "One job, start to finish" examples | `src/components/WorkedExamples.astro` (words and numbers come from `examples` in `site.ts`; each has to add up) |
| "What's it costing you now?" calculator | `src/components/CostNow.astro` (ranges and verdicts come from `cost` in `site.ts`) |
| Logo | `src/components/Logo.astro`, `public/favicon.svg` |
| Brand colours, type scale, buttons | `src/styles/global.css` |
| Pictures shown when a link is shared | `public/share/`, made by `scripts/share-images.py` (run it again if a page heading or drawing changes) |
| Where "Book a free first call" leads | `public/_redirects` (the buttons all go to `/book`) |
| Security headers | `public/_headers` |
| Search-engine visibility | `site.indexable` in `src/data/site.ts` (false = staging) |

## Run it

```bash
npm ci
npm run dev      # local dev server at http://localhost:4321
npm run build    # builds to ./dist
npm run check    # post-build sanity checks (pages, files, links, made-up numbers agree, noindex)
```

## Deploying

Production deploys come from Cloudflare's Git integration (Workers Builds): merging to `main` deploys,
and every other branch gets a preview URL. Changes go through pull requests; `main` is protected.

Manual fallback, from a machine logged in with `npx wrangler login`:

```bash
npm run deploy
```
