// Post-build sanity check. Run after `npm run build`: `npm run check`.
// Fails (exit 1) if the built site is missing pages or files, has broken in-page links,
// has worked examples whose numbers don't add up, has call buttons that lead nowhere,
// or still blocks search engines when site.indexable is true.
import { readFileSync, existsSync } from 'node:fs';

const errors = [];
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : (errors.push(`missing ${p}`), ''));

const home = read('dist/index.html');
read('dist/404.html');
for (const f of ['_headers', 'favicon.svg', 'apple-touch-icon.png', 'link-preview.jpg', 'fonts/outfit-300.woff2', 'fonts/outfit-400.woff2', 'fonts/outfit-500.woff2', 'fonts/outfit-600.woff2']) {
  if (!existsSync(`dist/${f}`)) errors.push(`missing dist/${f}`);
}

const ids = new Set([...home.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [, hash] of home.matchAll(/href="#([^"]+)"/g)) {
  if (!ids.has(hash)) errors.push(`broken anchor #${hash}`);
}
if (!/<h1[\s>]/.test(home)) errors.push('home page has no <h1>');

const data = readFileSync('src/data/site.ts', 'utf8');

// Each worked example has to add up: everything that comes in either goes through or needs a person.
const { examples, work, contact } = await import('../src/data/site.ts');
for (const ex of examples.items) {
  const [all, through, stopped] = ex.steps.map((s) => s.count);
  if (all !== through + stopped) errors.push(`example "${ex.id}": ${all} is not ${through} + ${stopped}`);
  if (stopped !== ex.queue.length) errors.push(`example "${ex.id}": says ${stopped} need you but lists ${ex.queue.length}`);
  if (!ex.done.title.includes(String(all))) errors.push(`example "${ex.id}": the finish line doesn't mention ${all}`);
}
for (const r of work.rows) {
  if (r.example && !examples.items.some((ex) => ex.id === r.example)) errors.push(`"${r.sector}" links to an example that doesn't exist: ${r.example}`);
}
// The calculator fills its numbers into this line of the enquiry email.
if (!contact.emailBody.includes('Roughly how many people do it:')) errors.push('contact.emailBody has lost the line the calculator fills in');

// The call buttons go to /book, which has to lead to a booking page.
if (home.includes('href="/book"') && !/^\/book\s+https:\/\/\S+\s+302$/m.test(read('dist/_redirects'))) errors.push('/book has no booking page to go to yet (public/_redirects)');

const indexable = /indexable:\s*true/.test(data);
const noindex = home.includes('noindex');
if (indexable && noindex) errors.push('site.indexable is true but the page still has noindex');

if (errors.length) {
  console.error('Check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`Check passed. ${ids.size} section anchors OK. Search engines: ${noindex ? 'blocked (staging)' : 'allowed'}.`);
