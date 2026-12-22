// Post-build sanity check. Run after `npm run build`: `npm run check`.
// Fails (exit 1) if the built site is missing pages or files, has a link that goes nowhere,
// has example figures that don't add up or don't agree with each other,
// or still blocks search engines when site.indexable is true.
import { readFileSync, existsSync } from 'node:fs';

const errors = [];
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : (errors.push(`missing ${p}`), ''));

const home = read('dist/index.html');
read('dist/404.html');
for (const f of ['_headers', 'favicon.svg', 'apple-touch-icon.png', 'fonts/outfit-300.woff2', 'fonts/outfit-400.woff2', 'fonts/outfit-500.woff2', 'fonts/outfit-600.woff2']) {
  if (!existsSync(`dist/${f}`)) errors.push(`missing dist/${f}`);
}

// Every link inside the site has to land on a page, and on a part of it that exists.
const { jobs } = await import('../src/data/jobs.ts');
const pages = ['/', '/pricing/', '/security/', '/privacy/', ...jobs.map((j) => `/jobs/${j.slug}/`)];
const html = Object.fromEntries(pages.map((p) => [p, read(`dist${p}index.html`)]));
const idsOn = (p) => new Set([...html[p].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
let links = 0;
for (const page of pages) {
  for (const [, href] of html[page].matchAll(/<a [^>]*?href="([/#][^"]*)"/g)) {
    links += 1;
    const [path, hash] = href.split('#');
    const to = path || page;
    if (to === '/book') continue; // checked further down
    if (!html[to]) errors.push(`${page} links to ${href}, which isn't a page (end it with a slash?)`);
    else if (hash && !idsOn(to).has(hash)) errors.push(`${page} links to ${href}, but there's no #${hash} there`);
  }
  if (!/<h1[\s>]/.test(html[page])) errors.push(`${page} has no <h1>`);
  const [, picture] = html[page].match(/og:image" content="https?:\/\/[^/]+([^"]+)"/) ?? [];
  if (!picture || !existsSync(`dist${picture}`)) errors.push(`${page} has no share picture at ${picture} (run scripts/share-images.py)`);
}

const data = readFileSync('src/data/site.ts', 'utf8');

// Each worked example has to add up: everything that comes in either goes through or needs a person.
const { examples, contact, cost, papers } = await import('../src/data/site.ts');
for (const ex of examples.items) {
  const [all, through, stopped] = ex.steps.map((s) => s.count);
  if (all !== through + stopped) errors.push(`example "${ex.id}": ${all} is not ${through} + ${stopped}`);
  if (stopped <= ex.queue.length) errors.push(`example "${ex.id}": says ${stopped} need you but lists ${ex.queue.length}. It shows three of them, so there should be more`);
  const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  if (ex.done.title !== `That’s ${words[ex.queue.length]} of the ${words[stopped]}.` || !ex.done.body.startsWith(`The other ${words[stopped - ex.queue.length]} `)) errors.push(`example "${ex.id}": the closing words don't match ${ex.queue.length} of ${stopped}`);
  // Better than one in nine would be better than the best accounts teams manage. Nobody would believe it, and they'd be right.
  if (stopped / all < 1 / 9) errors.push(`example "${ex.id}": only ${stopped} of ${all} need a person, which is too good to be true`);
}
for (const j of jobs) {
  if (j.example && !examples.items.some((ex) => ex.id === j.example)) errors.push(`job "${j.slug}" uses an example that doesn't exist: ${j.example}`);
}

// The same 40 invoices run through the invoice example, the calculator and the sample papers.
const same = (what, a, b) => { if (a !== b) errors.push(`${what}: ${a} and ${b} should be the same`); };
const money = (s) => Math.round(Number(s.replace(/[$,]/g, '')) * 100);
const [arrive, , stop] = examples.items[0].steps.map((x) => x.count);
const { findings, report } = papers;
const [people, hours, rate] = cost.inputs.map((i) => i.value);
const weekly = (findings.steps.reduce((n, s) => n + s.minutes, 0) * findings.perWeek) / 60;
same('sample findings and the invoice example, invoices a week', findings.perWeek, arrive);
same("sample findings and the calculator's starting hours", weekly, people * hours);
const figure = (label) => findings.figures.find((f) => f.label === label).value;
same('sample findings, cost a year', figure('What it costs you a year'), `$${(weekly * cost.weeks * rate).toLocaleString('en-NZ')}`);
same('sample report, matched and stopped', report.ran.matched + report.ran.stopped, report.ran.total);
if (!report.parts[0].body.startsWith(`${report.ran.total} invoices. ${report.ran.matched} matched and ${report.ran.stopped} `)) errors.push("sample report: the words don't match the numbers");
const after = Number(figure('After').replace(/\D/g, ''));
// What's left: every one approved, and the ones that stop checked and chased as well. The sample mustn't promise less than that.
const mins = Object.fromEntries(findings.steps.map((x) => [x.label, x.minutes]));
const left = (arrive * mins['Approve it'] + stop * (mins['Check it against the order'] + mins['Chase what’s wrong'])) / 60;
if (after < left) errors.push(`sample findings: says ${after} hours are left but it's ${left.toFixed(1)}`);
const saved = weekly - after;
same('sample report, hours back', report.subject.match(/\d+/)[0], String(Math.round((saved * report.ran.total) / findings.perWeek)));
const months = (money(figure('Fixed price to build it')) / 100 / (saved * cost.weeks * rate - cost.run * 12)) * 12;
if (Math.round(months) !== 10 || !findings.verdict.includes('ten months')) errors.push(`sample findings: it pays for itself in ${months.toFixed(1)} months, check the verdict`);

// The awkward cases on the job pages each need all three parts.
for (const j of jobs) for (const o of j.odd) if (o.length !== 3 || !o[2]) errors.push(`job "${j.slug}", "${o[0]}" doesn't say what we'd do about it`);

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
console.log(`Check passed. ${pages.length} pages, ${links} links and all the sums OK. Search engines: ${noindex ? 'blocked (staging)' : 'allowed'}.`);
