// Post-build sanity check. Run after `npm run build`: `npm run check`.
// Fails (exit 1) if the built site is missing pages or files, has a link that goes nowhere,
// has made-up numbers that don't add up or don't agree with each other,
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
const ids = idsOn('/');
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
const { examples, contact, demo, oneJob, cost, papers } = await import('../src/data/site.ts');
const { reader, pieces } = await import('../src/data/reader.ts');
for (const ex of examples.items) {
  const [all, through, stopped] = ex.steps.map((s) => s.count);
  if (all !== through + stopped) errors.push(`example "${ex.id}": ${all} is not ${through} + ${stopped}`);
  if (stopped <= ex.queue.length) errors.push(`example "${ex.id}": says ${stopped} need you but lists ${ex.queue.length}. It shows three of them, so there should be more`);
  // Better than one in nine would be better than the best accounts teams manage. Nobody would believe it, and they'd be right.
  if (stopped / all < 1 / 9) errors.push(`example "${ex.id}": only ${stopped} of ${all} need a person, which is too good to be true`);
}
for (const j of jobs) {
  if (j.example && !examples.items.some((ex) => ex.id === j.example)) errors.push(`job "${j.slug}" uses an example that doesn't exist: ${j.example}`);
}

// The same forty invoices run through the opening, the first example, the calculator and the sample papers.
const same = (what, a, b) => { if (a !== b) errors.push(`${what}: ${a} and ${b} should be the same`); };
const invoices = examples.items[0], money = (s) => Math.round(Number(s.replace(/[$,]/g, '')) * 100);
same('opening and first example, how many come in', demo.of, invoices.steps[0].count);
same('opening and first example, how many match', demo.matched, invoices.steps[1].count);
same('opening, reasons and invoices stopped', demo.stopped.reduce((n, why) => n + parseInt(why), 0), demo.of - demo.matched);
same('pictures and opening, how many match', oneJob.steps[1].count, demo.matched);
same('pictures and opening, how many stop', oneJob.steps[2].count, demo.of - demo.matched);
if (!oneJob.intro.includes(String(demo.of))) errors.push(`the words above the pictures don't mention ${demo.of} invoices`);
for (const x of oneJob.steps) if (!existsSync(`dist/film/${x.picture}.webp`)) errors.push(`missing dist/film/${x.picture}.webp (run scripts/scene-stills.py)`);
for (const v of demo.invoices) same(`opening, ${v.supplier}'s lines and total`, v.lines.reduce((n, [, m]) => n + money(m), 0), money(v.total));
const { findings, report } = papers;
const [people, hours, rate] = cost.inputs.map((i) => i.value);
const weekly = (findings.steps.reduce((n, s) => n + s.minutes, 0) * findings.perWeek) / 60;
same('sample findings and first example, invoices a week', findings.perWeek, invoices.steps[0].count);
same("sample findings and the calculator's starting hours", weekly, people * hours);
const figure = (label) => findings.figures.find((f) => f.label === label).value;
same('sample findings, cost a year', figure('What it costs you a year'), `$${(weekly * cost.weeks * rate).toLocaleString('en-NZ')}`);
same('sample report, matched and stopped', report.ran.matched + report.ran.stopped, report.ran.total);
if (!report.parts[0].body.startsWith(`${report.ran.total} invoices. ${report.ran.matched} matched and ${report.ran.stopped} `)) errors.push("sample report: the words don't match the numbers");
const after = Number(figure('After').replace(/\D/g, ''));
// What's left: every one approved, and the ones that stop checked and chased as well. The sample mustn't promise less than that.
const mins = Object.fromEntries(findings.steps.map((x) => [x.label, x.minutes]));
const left = (demo.of * mins['Approve it'] + (demo.of - demo.matched) * (mins['Check it against the order'] + mins['Chase what’s wrong'])) / 60;
if (after < left) errors.push(`sample findings: says ${after} hours are left but it's ${left.toFixed(1)}`);
const saved = weekly - after;
same('sample report, hours back', report.subject.match(/\d+/)[0], String(Math.round((saved * report.ran.total) / findings.perWeek)));
const months = (money(figure('Fixed price to build it')) / 100 / (saved * cost.weeks * rate - cost.run * 12)) * 12;
if (Math.round(months) !== 10 || !findings.verdict.includes('ten months')) errors.push(`sample findings: it pays for itself in ${months.toFixed(1)} months, check the verdict`);

// The message reader: the samples have to fit, and cutting one into pieces mustn't lose any of it.
for (const m of reader.samples) {
  if (m.message.length < reader.least || m.message.length > reader.most) errors.push(`reader sample "${m.label}" is too short or too long`);
  if (pieces(m.message).join('') !== m.message) errors.push(`reader sample "${m.label}" changes when it's cut into pieces`);
}
if (reader.on !== ids.has('real')) errors.push(`reader.on is ${reader.on} but the section ${ids.has('real') ? 'is' : "isn't"} on the page`);
for (const j of jobs) for (const o of j.odd) if (o.length !== 3 || !o[2]) errors.push(`job "${j.slug}", "${o[0]}" doesn't say what happens to it`);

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
