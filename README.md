# dreamlogic.co.nz

The DreamLogic website. Astro static site, deployed on Cloudflare Workers. Everything is a plain file apart from
`/api/read`, which reads one message for the "This one's real" section.

## Where things live

| Change | File |
| --- | --- |
| Any wording, prices, steps, contact email | `src/data/site.ts` |
| The six jobs (home page panels and their own pages) | `src/data/jobs.ts` |
| Home page layout | `src/pages/index.astro`, with bigger pieces in `src/components/` |
| Pricing page (steps in full, samples, calculator, other options, questions) | `src/pages/pricing.astro` |
| Job pages, IT page | `src/pages/jobs/[slug].astro`, `src/pages/security.astro` |
| Header, slim header, footer | `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro` |
| Copy-and-paste demo in the opening | `src/components/CopyPaste.astro` (words and invoices come from `demo` in `site.ts`) |
| "One job, start to finish" | `src/components/OneJob.astro` (words and numbers come from `oneJob` in `site.ts`) |
| Its three pictures | `public/film/`, made by `scripts/scene-stills.py` from `scripts/scene.ts` (run it again if the numbers change) |
| The 3D paper in the opening, and what's printed on it | `src/scripts/paper.ts` (WebGL2, no library) |
| "This one's real", the message reader | `src/data/reader.ts` (words, samples, limits and an on/off switch), `src/components/Reader.astro`, `src/worker.ts` (the part that does the reading) |
| Drawings of the six jobs | `src/components/JobDrawing.astro` |
| Sample findings, data map and monthly report | `src/components/Papers.astro`, `src/components/DataMap.astro` (from `papers` in `site.ts`) |
| "What's left for a person" examples | `src/components/WorkedExamples.astro` (words and numbers come from `examples` in `site.ts`; each has to add up) |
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

## Keeping it believable

The numbers in the examples are made up, and labelled as made up. They still have to be believable to somebody who
does the job. Nearly one supplier invoice in five needs a person to look at it, and the best accounts teams get that to
about one in nine, so ours stops one in seven. `npm run check` fails if an example does better than the best.

The awkward cases on the job pages say how we'd plan for each one, as a rule. They don't describe a product.

## The message reader

A visitor's message goes to `/api/read`, a small AI model on our hosting reads it, and the answer goes straight back.
Nothing is saved or logged, so don't add logging to `src/worker.ts`: the privacy page says there isn't any.

- **Turn it off:** set `on: false` in `src/data/reader.ts`. The section goes and nothing gets read.
- **Limits:** six reads a minute for each visitor (`wrangler.jsonc`), and 300 a day (`A_DAY` in `src/worker.ts`), which is well inside the hosting's free daily allowance. When it runs out, the page says so.
- **Our rule, not the model's:** anything that looks like a trick goes to a manager and is never marked urgent.
- **Check it's working on a preview:** open `/api/read?sample=0` (or 1, 2) on the preview address. That doesn't work on the live domain.

## Deploying

Production deploys come from Cloudflare's Git integration (Workers Builds): merging to `main` deploys,
and every other branch gets a preview URL. Changes go through pull requests; `main` is protected.

Manual fallback, from a machine logged in with `npx wrangler login`:

```bash
npm run deploy
```
