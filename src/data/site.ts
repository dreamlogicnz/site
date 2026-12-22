// All of the site's words live here, apart from the six jobs, which are in jobs.ts. Most content edits only touch this file.
// Layout and styling live in src/pages/index.astro and src/components/.

export const site = {
  name: 'DreamLogic',
  url: 'https://dreamlogic.co.nz',
  email: 'hello@dreamlogic.co.nz',
  title: 'DreamLogic: Automation and integration. New Zealand owned and operated.',
  description:
    'DreamLogic automates the repetitive work between your systems. Fixed price, live in weeks, and looked after by us once it is running. And you’ll know exactly what data goes where before anything goes live.',
  // Staging: keep search engines out until launch. Flip to true when the domain goes live.
  indexable: false,
};

// A one-line message across the top of every page. Set to null to remove it.
export const banner: string | null = null;

export const nav = [
  { href: '/#what', label: 'What we do' },
  { href: '/#about', label: 'Who we are' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/security/', label: 'Data and security' },
  { href: '/#contact', label: 'Contact' },
];

export const hero = {
  heading: 'Stop paying people to copy and paste.',
  lead: 'We connect your systems, automate the repetitive work between them, and put AI to work on your data. Fixed price, live in weeks, and looked after by us once it’s running.',
  primaryCta: { label: 'Book a free first call' },
  secondaryCta: { label: 'See what we do', href: '#what' },
};

// Why AI needs DreamLogic: the data problem. The words sit under the opening and the diagram beside the headline.
export const why = {
  heading: 'AI is only as good as the data you give it',
  paragraphs: [
    'AI is remarkably good at spotting patterns, reasoning through messy information and making judgement calls. But in most businesses, the data it needs is scattered across inboxes, spreadsheets, job systems and accounts, and nothing brings it together.',
    'That’s the gap we fill. We connect the systems you already have, bring the data together cleanly and put AI to work on your real business, not just in a chat window.',
  ],
  // The diagram beside the headline. Four sources and three outcomes is the designed fit.
  diagram: {
    sourcesLabel: 'Wherever your data lives',
    sources: ['Databases', 'Software', 'Websites', 'External sources'],
    hub: { label: 'DreamLogic', body: 'Connected, cleaned and combined' },
    ai: 'AI',
    outputs: [
      { title: 'Analyse', body: 'Where time and money go' },
      { title: 'Recommend', body: 'Shows its reasoning' },
      { title: 'Act', body: 'Within limits you set' },
    ],
  },
};

// Everything we do, in general terms. The jobs people ask about are in jobs.ts.
export const services = {
  heading: 'What we do',
  intro: 'Automation and AI for organisations of 5 to 500 people, from trades and primary industries through to councils and utilities.',
  items: [
    { title: 'Connect your systems', body: 'We bring together the data in your inboxes, spreadsheets, job system and accounts. Older systems can join in too, because our automation can work through the screens like your team does.' },
    { title: 'Automate the repetitive work', body: 'The retyping, matching, sorting and reporting between those systems runs on its own, and only the exceptions reach a person.' },
    { title: 'Put AI to work on your data', body: 'It can analyse, recommend and act on your real business, within limits you set. Anything about money or safety waits for a person.' },
    { title: 'Choose the right AI for the job', body: 'There’s no single best one. We choose it with you, weighing up cost, capability and where your data goes.' },
    { title: 'Run AI on your own hardware', body: 'Where data can’t leave the building, we run AI models on your own equipment and look after them like everything else we build.' },
    { title: 'Keep it all running', body: 'We monitor it, fix it, make changes as your business moves, and report the hours it saved.' },
  ],
};

// The six jobs themselves are in jobs.ts.
export const work = {
  heading: 'The work nobody should be doing twice',
  intro: 'Every business has a job someone does by hand because two systems don’t talk. These are the ones we hear about most.',
  byHand: 'By hand',
  automated: 'Automated',
  more: 'See how it works',
  other: 'Got a different one? Tell us about it.',
};

// Worked examples for the job pages: what an automated job looks like from the customer's side. The visitor deals with
// three of the ones that need a person. The figures are examples, but each has to add up: the first count is the other
// two together. `npm run check` tests this. Keep them believable: across the industry nearly one supplier invoice in five
// needs a person, and the best teams get that to about one in nine. Ours is one in seven.
export const examples = {
  queueTitle: 'Waiting for you',
  again: 'Start again',
  note: 'Example figures. You set the limits, so you decide what needs a person.',
  items: [
    {
      id: 'invoices',
      intro: 'In this example, 40 supplier invoices come in over a week.',
      steps: [
        { count: 40, title: 'come in', body: 'Each one is read as it arrives, however the supplier lays it out.' },
        { count: 34, title: 'match', body: 'Every line matches the order and your price list. They’re entered in your accounts, ready to approve.' },
        { count: 6, title: 'need you', body: 'Something doesn’t match, so they wait for a person, with the reason.' },
      ],
      queue: [
        {
          title: 'The price is over your list',
          facts: [
            { label: 'Invoiced', value: '$7.40 each' },
            { label: 'Your price list', value: '$6.85 each' },
            { label: 'Difference on 60', value: '$33.00' },
          ],
          reason: 'That’s 8% over. You set the limit at 5%.',
          choices: [
            { label: 'Query it', result: 'Query to the supplier drafted, ready for you to send.' },
            { label: 'Approve it', result: 'Approved by you and entered in the accounts.' },
          ],
        },
        {
          title: 'It might be a duplicate',
          facts: [
            { label: 'This invoice', value: '20418, $1,264.00' },
            { label: 'Monday’s invoice', value: '20391, $1,264.00' },
          ],
          reason: 'Same supplier, same total, same delivery date.',
          choices: [
            { label: 'Hold it', result: 'On hold. A note asking which one stands is drafted.' },
            { label: 'Pay both', result: 'Both entered, with your decision on the record.' },
          ],
        },
        {
          title: 'There’s no order for it',
          facts: [
            { label: 'Order number', value: 'Blank' },
            { label: 'Closest match', value: 'None in 90 days' },
          ],
          reason: 'There’s nothing to check it against, so a person needs to decide.',
          choices: [
            { label: 'Ask the site manager', result: 'Question sent. The answer comes back to you with the invoice.' },
            { label: 'Approve it', result: 'Approved by you and entered in the accounts.' },
          ],
        },
      ],
      done: { title: 'That’s three of the six.', body: 'The other three would be in the same list. The 34 that matched only need approving.' },
    },
    {
      id: 'jobs',
      intro: 'In this example, your crews finish 60 jobs in a week.',
      steps: [
        { count: 60, title: 'finish', body: 'Time on site, travel and the quote are picked up from the systems you already use.' },
        { count: 52, title: 'add up', body: 'Each one is costed and set beside its quote.' },
        { count: 8, title: 'need you', body: 'Something doesn’t look right, so they wait for someone who knows the job.' },
      ],
      queue: [
        {
          title: 'It took twice as long as quoted',
          facts: [
            { label: 'Quoted', value: '6 hours' },
            { label: 'On site', value: '12 hours' },
          ],
          reason: 'You asked to see anything more than a quarter over.',
          choices: [
            { label: 'Ask the crew', result: 'Question sent to the crew lead. The answer goes on the job.' },
            { label: 'It’s expected', result: 'Marked as expected. It won’t be raised again.' },
          ],
        },
        {
          title: 'A return visit wasn’t logged',
          facts: [
            { label: 'Job finished', value: 'Last week' },
            { label: 'Back on site', value: 'Tuesday, 1 h 40 min' },
          ],
          reason: 'It was at the same address, so it probably belongs to this job.',
          choices: [
            { label: 'Add it to the job', result: 'Added. The job’s cost now includes the return trip.' },
            { label: 'Leave it out', result: 'Left out, with your decision on the record.' },
          ],
        },
        {
          title: 'There’s no quote for it',
          facts: [
            { label: 'Cost', value: '$1,140' },
            { label: 'Quote', value: 'None found' },
          ],
          reason: 'Without a quote, you can see the cost but not whether the job made money.',
          choices: [
            { label: 'Ask the office', result: 'Request sent. The job waits until the quote turns up.' },
            { label: 'Cost it anyway', result: 'Costed, and marked as having no quote.' },
          ],
        },
      ],
      done: { title: 'That’s three of the eight.', body: 'The other five would be in the same list. You can see which jobs made money, and use that for the next quote.' },
    },
    {
      id: 'requests',
      intro: 'In this example, 90 requests come in over a week, by email, phone and web form.',
      steps: [
        { count: 90, title: 'come in', body: 'Emails, voicemails and forms are all read the same way, as they arrive.' },
        { count: 78, title: 'go to the right person', body: 'Each one is checked against your records and arrives with a short summary.' },
        { count: 12, title: 'need you', body: 'It isn’t clear where these should go, so a person decides.' },
      ],
      queue: [
        {
          title: 'It could belong to two teams',
          facts: [
            { label: 'Asks about', value: 'A refund and a new order' },
            { label: 'Could go to', value: 'Accounts or sales' },
          ],
          reason: 'It fits both teams, so a person needs to decide.',
          choices: [
            { label: 'Send to both', result: 'Sent to both, each with their part of the request.' },
            { label: 'Accounts first', result: 'Sent to accounts, with a reminder set for sales.' },
          ],
        },
        {
          title: 'This one sounds urgent',
          facts: [
            { label: 'Message', value: '“Water’s coming through the ceiling”' },
            { label: 'Received', value: '6:42 am' },
          ],
          reason: 'You asked to see anything urgent straight away.',
          choices: [
            { label: 'Call them', result: 'Their number and history are ready for whoever calls.' },
            { label: 'Book the first slot', result: 'First slot today held. The confirmation is drafted.' },
          ],
        },
        {
          title: 'This customer isn’t in your records',
          facts: [
            { label: 'Name', value: 'No match' },
            { label: 'Closest match', value: 'Same address, different name' },
          ],
          reason: 'They could be new, or they could have changed their name.',
          choices: [
            { label: 'They’re new', result: 'New record drafted for you to check.' },
            { label: 'Same customer', result: 'Matched to the record you already have.' },
          ],
        },
      ],
      done: { title: 'That’s three of the twelve.', body: 'The other nine would be in the same list, so nobody has to read all 90 to find them.' },
    },
  ],
};

// The cost calculator. It runs in the visitor's browser; nothing is sent unless they email it to us.
// Verdicts go by the yearly cost: the first one whose `under` it is below, otherwise the last.
export const cost = {
  heading: 'What’s it costing you now?',
  intro: 'Think of one job. Rough numbers are fine.',
  weeks: 46, // four weeks' leave and the public holidays taken off
  inputs: [
    { id: 'people', label: 'People who do it', min: 1, max: 30, step: 1, value: 5, prefix: '' },
    { id: 'hours', label: 'Hours a week, each', min: 1, max: 30, step: 1, value: 4, prefix: '' },
    { id: 'rate', label: 'Cost of an hour, with overheads', min: 30, max: 120, step: 5, value: 55, prefix: '$' },
  ],
  hoursLabel: 'hours a year',
  moneyLabel: 'a year',
  verdicts: [
    { under: 15000, title: 'Probably not worth it yet.', body: 'Automating a job this size could cost more than it saves. Come back to it if it grows.', cta: 'Ask us anyway' },
    { under: 40000, title: 'It could go either way.', body: 'It’s worth a call if the job is growing, or if mistakes in it are expensive.', cta: 'Email us these numbers' },
    { under: null, title: 'It’s worth a call.', body: 'A job this size costs enough that automating it could pay for itself.', cta: 'Email us these numbers' },
  ],
  note: 'Based on 46 working weeks. This is what the job costs today. How much of that we can take away is what the Automation Check finds out.',
  print: 'Print a summary',
  // The printed page. `build` and `run` are the ends of our published prices, for working out when it pays for itself.
  build: [15000, 35000],
  run: 800,
  sheet: {
    heading: 'Is this job worth automating?',
    job: 'The job:',
    now: 'What it costs now',
    price: 'What it would cost to automate',
    extra: 'AI usage and hosting are extra, passed on at cost and capped by limits you agree.',
    pays: 'What it would have to save',
    // {lo} and {hi} are the shares of the hours it has to take away to cover the first year; {after} is the monthly fee's share.
    paysNever: 'At this size it wouldn’t pay for itself within a year, even if it took away every hour.',
    paysSome: 'To pay for itself within a year it would have to take away at least {lo} of those hours, at the bottom of our price range. At the top it would take longer than a year.',
    paysAll: 'To pay for itself within a year it would have to take away between {lo} and {hi} of those hours, depending on the build.',
    paysAfter: 'After that, the monthly fee is about {after} of what the job costs you now.',
    others: 'The other ways to deal with it',
    next: 'What happens next',
    nextBody: 'A free first call, to find out whether it’s a fit. Then a fixed price in writing before anything starts.',
  },
};

// The other ways a business could deal with the same job, and when each is the right call.
export const options = {
  heading: 'Your other options',
  intro: 'We’re not the only way to deal with a job like this. Sometimes one of these is the better choice.',
  items: [
    {
      title: 'Hire someone to fix it',
      body: 'A good choice if there’s a full-time role in it. If there isn’t, it’s hard to find one person who can map a process, connect systems, build with AI and keep it all running.',
    },
    {
      title: 'Buy a bigger system',
      body: 'A good choice if the one you have can’t do what you need. If it can, you’d be moving data and retraining people, and the new one would still need connecting to everything else.',
    },
    {
      title: 'Ask your IT provider',
      body: 'They keep your systems running and secure. Redesigning the work that happens between those systems is a different job, and we’re happy to do it alongside them.',
    },
    {
      title: 'Use the AI you already pay for',
      body: 'It’s good for writing, searching and summarising. It won’t connect your systems by itself, though. Someone still has to build that, set the limits and keep it working.',
    },
  ],
  us: {
    title: 'When to talk to us',
    points: [
      'The job comes up every week.',
      'It crosses two or more systems you want to keep.',
      'The people doing it were hired for something else.',
    ],
    body: 'If that sounds familiar, it’s worth a call.',
    cta: 'Book a free first call',
  },
};

// The three steps. The home page shows the names, times, prices and one line each. /pricing/ shows all of it.
export const engage = {
  heading: 'Three steps, each with a fixed price',
  intro: 'Start small, prove the saving, then let us run it. Prices are in New Zealand dollars.',
  steps: [
    {
      name: 'Automation Check',
      duration: 'Two weeks',
      price: '$4–6k',
      body: 'We map one painful process as it’s really done, workarounds and all.',
      points: [
        'What the job costs you today, measured',
        'A fixed quote to automate it',
        'A straight answer if it won’t save more than it costs',
      ],
      note: 'Credited in full against the Sprint that follows.',
    },
    {
      name: 'Automation Sprint',
      duration: 'Four to six weeks',
      price: '$15–35k fixed',
      body: 'We build that one workflow, test it alongside your team, and put it live.',
      points: [
        'You keep your job system, accounts and payroll',
        'Where there’s no proper integration, our automation works through the screens like your team does',
        'If it takes longer than we estimated, that’s on us',
      ],
      note: 'Half on signing, half at go-live.',
    },
    {
      name: 'Run Contract',
      duration: 'Monthly',
      price: 'From $800 a month',
      body: 'We keep it running, so nobody on your team has to.',
      points: [
        'When a supplier changes a form or an update moves something, we notice and fix it',
        'Changes as your business moves',
        'A monthly report: what ran, what we fixed and the hours it saved',
      ],
      note: 'Twelve-month term, renewing annually. Plus running costs such as AI usage and hosting, passed on at cost and capped by spending limits you agree. Any licences are set out in your statement of work.',
    },
  ],
  more: 'See pricing in full',
  aside: 'Already know exactly what you want automated? Skip the Check. One call, then a fixed Sprint quote.',
};

// Three samples of what a customer gets, for a fictional company with the same 40 invoices a week as the invoice example.
// The sums have to agree with each other and with the calculator's starting numbers: `npm run check` tests this.
export const papers = {
  heading: 'What you get in writing',
  intro: 'These samples are for a fictional joinery company that gets 40 supplier invoices a week.',
  scroll: 'Sample documents',
  sample: 'Sample',
  findings: {
    when: 'After the Check',
    what: 'What the job costs you now, and a price to fix it.',
    title: 'Supplier invoices, from inbox to accounts',
    who: 'Example Joinery, measured over two weeks',
    perWeek: 40,
    steps: [
      { label: 'Open it and save it', minutes: 2, goes: true },
      { label: 'Key it in', minutes: 8, goes: true },
      { label: 'Check it against the order', minutes: 9, goes: true },
      { label: 'Chase what’s wrong', minutes: 7, goes: true },
      { label: 'Approve it', minutes: 4, goes: false },
    ],
    minutes: 'Minutes for each invoice',
    key: 'Orange is what we’d automate. Approving stays with you.',
    figures: [
      { label: 'Your team’s time now', value: '20 hours a week' },
      { label: 'After', value: 'About 5' },
      { label: 'What it costs you a year', value: '$50,600' },
      { label: 'Fixed price to build it', value: '$22,500' },
      { label: 'Then to run it', value: '$800 a month' },
    ],
    verdict: 'Worth doing? Yes. It pays for itself in about ten months.',
  },
  map: {
    when: 'Before it goes live',
    what: 'Where your data goes, and who can see it.',
    title: 'Where your invoices go',
    inbox: { name: 'Your inbox', sees: 'Reads supplier emails only', where: 'New Zealand' },
    orders: { name: 'Your job system', sees: 'Reads orders and prices', where: 'Australia' },
    us: { name: 'Your automation', sees: 'Run by DreamLogic. Keeps a record of every run.', where: 'New Zealand' },
    ai: { name: 'AI model', sees: 'Invoice text only. Kept 30 days, not used for training.', where: 'Australia' },
    accounts: { name: 'Your accounts', sees: 'Drafts bills. Can’t approve or pay them.', where: 'Australia' },
    never: 'Never touched: payroll, and your own bank account.',
  },
  report: {
    when: 'Every month after',
    what: 'What ran, what we fixed and what it saved.',
    from: 'DreamLogic',
    to: 'Example Joinery',
    subject: 'March: 65 hours back',
    ran: { total: 174, matched: 148, stopped: 26 },
    parts: [
      { label: 'What ran', body: '174 invoices. 148 matched and 26 needed you.' },
      { label: 'What we fixed', body: 'Example Timber changed its layout on the 12th. Its invoices were held for a person until we fixed it the next day.' },
      { label: 'What we changed', body: 'You asked to let fixings through at up to 8% over. Done on the 20th.' },
      { label: 'Running costs', body: '$46 for AI and hosting. Your limit is $120.' },
      { label: 'Worth a look', body: 'Fourteen of the 26 were one supplier, and nearly all of those were price differences. It may be time for a new price list.' },
    ],
  },
};

// The questions a careful buyer asks. Answers only say what's in our statement of work or elsewhere on the site.
export const questions = {
  heading: 'Common questions',
  items: [
    {
      q: 'What if it gets something wrong?',
      a: 'It’s built to stop and ask rather than guess. Anything outside your limits goes to a person with the reason, and so does anything about money or safety. Before it goes live, we run it alongside your team on past weeks and a live one, and we fix or explain every difference.',
    },
    {
      q: 'How much of our time will it take?',
      a: 'Some, mostly early on. We need someone who knows the job to walk us through it, access to the systems, and a couple of past weeks to test on. Allow about half a day to check the results with us before it goes live.',
    },
    {
      q: 'What if our system is old?',
      a: 'If it can export a file or be used through a screen, there’s usually a way in. We find that out in the Check, before you’ve paid for a build.',
    },
    {
      q: 'Will people lose their jobs?',
      a: 'That’s up to you. The jobs we look for are done by people who were hired for something else. They get those hours back for the work you hired them to do.',
    },
    {
      q: 'Will our data end up training somebody’s AI?',
      a: 'Your data map says what each provider sees, how long they keep it and whether they can train on it, before anything goes live. If you don’t like an answer, we use a different provider or run the AI on your own hardware.',
    },
    {
      q: 'Do you use this yourselves?',
      a: 'Yes. We run DreamLogic on the same AI and automation we build for our customers, from timesheets to finance reporting.',
    },
    {
      q: 'How will we know it worked?',
      a: 'We measure the job before we start, then report the hours saved every month. You’re comparing two numbers from your own business.',
    },
    {
      q: 'What if one of you isn’t available?',
      a: 'Every job has a plain-English guide, and every change is reviewed and recorded, so nothing relies on one person’s memory. You also always deal with the people who build it.',
    },
  ],
};

// The /pricing/ page. Its sections use `engage`, `papers`, `cost`, `options` and `questions`.
export const pricing = {
  title: 'Pricing',
  description: 'What DreamLogic charges, what you get for it, and how to work out whether a job is worth automating.',
  lead: 'Start small, prove the saving, then let us run it. The ranges depend on the size of the job, and you get a fixed quote before you commit to anything. Prices are in New Zealand dollars.',
  end: { heading: 'Not sure it’s worth it?', body: 'Tell us the job and we’ll give you a straight answer. The first call’s free.' },
};

// For procurement and IT teams. The home page shows `intro` and `short`; /security/ shows all the groups.
export const data = {
  heading: 'Data and security',
  intro:
    'Security and AI aren’t a trade-off. We design for both from the first conversation, so you get the benefit of AI and stay in control of your data.',
  short: [
    'You see where your data goes, in writing, before anything goes live.',
    'Every system and AI model sees only what its job needs.',
    'Where data can’t leave the building, the AI runs on your own hardware.',
  ],
  more: 'Everything your IT team will want to know',
  groups: [
    {
      name: 'Your data',
      rows: [
        { name: 'Where it goes', body: 'Before anything goes live you get a data map: what’s touched, where it flows and which country it’s in. Your data is always yours.' },
        { name: 'Kept apart', body: 'You have your own credentials and service accounts. Your data never mixes with another customer’s.' },
        { name: 'Encryption', body: 'In transit and at rest, wherever the systems involved support it.' },
      ],
    },
    {
      name: 'AI',
      rows: [
        { name: 'AI models', body: 'Chosen per job. You know which provider sees which data, and you choose the trade-off between cost, capability and where it runs: overseas, in your own country or on your own hardware.' },
        { name: 'AI on your own hardware', body: 'Where data can’t leave the building, we run AI models on your own equipment and look after them like everything else we build.' },
        { name: 'People stay in control', body: 'AI works inside limits you set. Anything about money or safety waits for a person.' },
      ],
    },
    {
      name: 'Access',
      rows: [
        { name: 'Least-privilege access', body: 'Every system and AI model sees only what its job needs.' },
        { name: 'Passwords and keys', body: 'In dedicated vaults. Never in code, spreadsheets or email.' },
        { name: 'Connections', body: 'They go out from your network, never in, so there are no inbound ports to open.' },
      ],
    },
    {
      name: 'Running it',
      rows: [
        { name: 'Hosting', body: 'Established cloud infrastructure, behind its security and access controls.' },
        { name: 'Changes', body: 'Reviewed and recorded, so there’s always a full history of what we’ve built for you.' },
        { name: 'Logs', body: 'Every run, every failure and every item handled is recorded from day one.' },
        { name: 'In writing', body: 'A statement of work with the scope, price, timeline and what “done” means, signed before we start.' },
      ],
    },
  ],
};

// The /security/ page: the same rows, written to be sent to an IT team.
export const security = {
  title: 'Data and security',
  description: 'What DreamLogic touches, where your data goes and who can change it. For IT and procurement teams.',
  heading: 'For your IT team',
  lead: 'What we touch, where it goes and who can change it. Send this to whoever looks after your systems, or bring them to the first call.',
  copy: { label: 'Copy the link', done: 'Copied' },
  print: 'Print this page',
  map: { heading: 'A sample data map', body: 'You get one of these for every job, before anything goes live. This sample is for a fictional joinery company.' },
  ask: {
    heading: 'What we’ll ask you for',
    items: [
      'A service account for each system, with only the access the job needs',
      'Read access to begin with, and write access only where the job needs it',
      'A test system, if you have one, and a couple of past weeks to test with',
      'Your own rules: where data can live, and who has to approve access',
    ],
  },
  end: { heading: 'Something we haven’t covered?', body: 'Ask us. If there’s a security questionnaire, send it over.' },
};

export const about = {
  heading: 'Who we are',
  paragraphs: [
    'DreamLogic is New Zealand owned and operated, built from the ground up by two senior solution architects. We started it because we think businesses deserve better help with AI than they’re getting: used in the right places, at a sensible cost, and built properly.',
    'Between us we’ve spent nearly 50 years designing and running systems, many of them behind essential services, the kind that aren’t allowed to fall over. We bring that same care to every automation, whatever the size of the business. We’ve both run our own businesses too.',
    'We run DreamLogic on the same AI and automation we build for our customers, from timesheets to finance reporting. It saves each of us hours every week.',
  ],
  // Set large, between the two halves.
  statement: 'If it isn’t good enough for us, it isn’t good enough for you.',
  more: [
    'We want to be the team businesses turn to when they’re ready to put AI to work. If you have an IT team, we work alongside them and add to what they already know. If you don’t, we fill that gap. Either way, you’re talking to the people who build it.',
    'We’re proud to be a Kiwi business, but we don’t think where you’re based should decide the quality of help you get. Whether you’re down the road or on the other side of the world, you should have access to the best in the business.',
  ],
};

export const contact = {
  heading: 'What’s the job you’d automate first?',
  body: 'Pick a time and tell us about it in a couple of lines. There’s no cost and no commitment until you agree to a fixed price.',
  steps: [
    { title: 'You pick a time', body: 'Choose when suits you, and tell us about the job: what it is, who does it and which systems it touches.' },
    { title: 'A free first call', body: 'Half an hour, online. We’ll tell you honestly whether it’s a fit.' },
    { title: 'A fixed price', body: 'You get a fixed quote for an Automation Check, or for the Sprint straight away if the job is already clear.' },
  ],
  // Where /book leads is set in public/_redirects.
  cta: { label: 'Book a free first call', href: '/book' },
  write: 'Rather write? We come back within one business day.',
  emailSubject: 'First call',
  copy: { label: 'Copy address', done: 'Copied' },
  emailBody: 'Business name:\n\nIndustry:\n\nThe job I’d automate first:\n\nRoughly how many people do it:\n\nThe systems involved:\n\nAnything else you’d like help with:\n',
};

// Privacy page (/privacy). Plain-English; have it checked before relying on it.
export const privacy = {
  title: 'Privacy',
  updated: 'December 2026',
  intro:
    'We help organisations look after their data, so we take care of yours. This page explains what we collect through this website and how we handle it, in line with the New Zealand Privacy Act 2020.',
  sections: [
    {
      heading: 'What we collect',
      body: [
        'This website uses privacy-friendly analytics to count visits and see which pages are useful. It doesn’t use cookies or advertising trackers, and it doesn’t follow you across other sites. We don’t build profiles of visitors.',
        'The cost calculator and the examples run in your browser. Nothing you enter or choose reaches us unless you send it in an email.',
        'Like any website, the service that hosts and protects it records basic technical details of each visit, such as your IP address, browser and the page requested. These are used only to measure visits, protect the site from attacks and keep it working.',
        'If you email us, we receive what you choose to send: usually your name, email address, organisation and a description of the work you’d like help with.',
        'If you book a call, the booking page asks for your name, your email address and a few lines about the job. It runs on the same service as our email and calendar.',
      ],
    },
    {
      heading: 'How we use it',
      body: [
        'We use what you send us to reply, to understand whether we can help, and to prepare a quote. We don’t sell or rent your information, and we don’t add you to marketing lists.',
      ],
    },
    {
      heading: 'Where it’s stored',
      body: [
        'Our email and website run on established global providers, so your information may be stored or processed outside New Zealand. We choose providers with strong security and privacy safeguards, and we keep only what we need for as long as we need it.',
        'Data from customer projects is handled under the statement of work and data map we agree with each customer, not this page.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it. Email us and we’ll respond within 20 working days.',
        'If you’re not happy with how we’ve handled your information, please tell us first. You can also complain to the Office of the Privacy Commissioner at privacy.org.nz.',
      ],
    },
  ],
};

export const footer = {
  tagline: 'New Zealand owned and operated. Working with businesses wherever they are.',
  jobs: 'What we automate',
  more: 'More',
  links: [
    { href: '/#what', label: 'What we do' },
    { href: '/#about', label: 'Who we are' },
    { href: '/pricing/', label: 'Pricing' },
    { href: '/security/', label: 'Data and security' },
    { href: '/privacy/', label: 'Privacy' },
  ],
  talk: 'Talk to us',
};

export const mailto = (subject?: string, body?: string) => {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : '',
    body ? `body=${encodeURIComponent(body)}` : '',
  ].filter(Boolean);
  return `mailto:${site.email}${params.length ? `?${params.join('&')}` : ''}`;
};
