# dreamlogic.co.nz

The DreamLogic website. Astro static site, deployed on Cloudflare Workers as plain files.

## Where things live

| Change | File |
| --- | --- |
| Any wording, prices, steps, contact email | `src/data/site.ts` |
| The six jobs (home page panels and their own pages) | `src/data/jobs.ts` |
| Home page layout | `src/pages/index.astro`, with bigger pieces in `src/components/` |
| Pricing page (steps in full, samples, calculator, other options, questions) | `src/pages/pricing.astro` |
| Job pages, IT page | `src/pages/jobs/[slug].astro`, `src/pages/security.astro` |
| Header, slim header, footer | `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro` |
| The diagram beside the headline | `src/components/DataDiagram.astro` (words come from `why.diagram` in `site.ts`) |
| Drawings of the six jobs | `src/components/JobDrawing.astro` |
| Sample findings, data map and monthly report | `src/components/Papers.astro`, `src/components/DataMap.astro` (from `papers` in `site.ts`) |
| "An example week" on the job pages | `src/components/WorkedExample.astro` (words and numbers come from `examples` in `site.ts`; each has to add up) |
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
npm run check    # post-build sanity checks (pages, files, links, example figures agree, noindex)
```

## Writing for it

The site is about the company and everything it can do. A single job, with its example, belongs on that job's own page and
not on the home page. Write the way you'd say it to a customer in person: plain words, whole sentences, nothing clever.

The figures in the examples are labelled as examples, and they have to be believable to somebody who does the job. Nearly
one supplier invoice in five needs a person to look at it, and the best accounts teams get that to about one in nine, so
ours is one in seven. `npm run check` fails if an example does better than the best.

## Deploying

Production deploys come from Cloudflare's Git integration (Workers Builds): merging to `main` deploys,
and every other branch gets a preview URL. Changes go through pull requests; `main` is protected.

Manual fallback, from a machine logged in with `npx wrangler login`:

```bash
npm run deploy
```
