// All of the site's words live here. Most content edits only touch this file.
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
  { href: '#work', label: 'What we automate' },
  { href: '#example', label: 'How it works' },
  { href: '#engage', label: 'Pricing' },
  { href: '#data', label: 'Data and security' },
  { href: '#contact', label: 'Contact' },
];

export const hero = {
  heading: 'Stop paying people to copy and paste.',
  lead: 'We automate the repetitive work between your systems. Fixed price, live in weeks, and looked after by us once it’s running.',
  primaryCta: { label: 'Book a free first call' },
  secondaryCta: { label: 'See how it works', href: '#example' },
};

// The animated diagram beside the hero heading.
export const flow = {
  manualSteps: [
    'Email arrives',
    'Retyped into a spreadsheet',
    'Checked against the price list',
    'Keyed into the accounts',
    'Chase the ones that don’t match',
  ],
  doneLabel: 'Done',
  doneLines: ['Runs on its own.', 'Only the exceptions reach a person.'],
};

// Why AI needs DreamLogic: the data problem. Follows the worked examples.
export const why = {
  heading: 'AI is only as good as the data you give it',
  paragraphs: [
    'AI is remarkably good at spotting patterns, reasoning through messy information and making judgement calls. But in most businesses, the data it needs is scattered across inboxes, spreadsheets, job systems and accounts, and nothing brings it together.',
    'That’s the gap we fill. We connect the systems you already have, bring the data together cleanly and put AI to work on your real business, not just in a chat window.',
  ],
  // Diagram under the paragraphs. Four sources and three outcomes is the designed fit.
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

export const work = {
  heading: 'The work nobody should be doing twice',
  intro:
    'Built for organisations of 5 to 500 people, from trades and primary industries through to councils and utilities. These are the challenges we hear about most, and each one is well suited to automation.',
  columns: { sector: 'The job', byHand: 'Done by hand today', automated: 'Once it’s automated' },
  seeIt: 'See it work',
  rows: [
    {
      sector: 'Retyping between systems',
      byHand: 'Job sheets, supplier emails and reports keyed into the job system, the accounts and a spreadsheet or two.',
      automated: 'Entered once, everywhere it needs to go. Timesheets, orders and invoices drafted, ready to check.',
    },
    {
      sector: 'Matching money',
      example: 'invoices',
      byHand: 'Payments, remittances and supplier invoices matched line by line, with the leftovers chased at month end.',
      automated: 'Every payment matched as it lands. Only the mismatches reach a person.',
    },
    {
      sector: 'Knowing what a job cost',
      example: 'jobs',
      byHand: 'Hours, travel and materials added up from three different systems, if anyone gets to it.',
      automated: 'Time on site, travel and vehicle costs pulled together for every job, beside the price you quoted.',
    },
    {
      sector: 'Sorting what comes in',
      example: 'requests',
      byHand: 'Requests arriving by email, phone and web form, read and sorted by a person.',
      automated: 'Each one classified, checked against your records and routed with a summary, before anyone opens it.',
    },
    {
      sector: 'Pulling reports together',
      byHand: 'Monthly reports and compliance records pieced together from several systems.',
      automated: 'Data gathered as it changes. Reports drafted for a person to review and sign off.',
    },
    {
      sector: 'Deciding from live data',
      byHand: 'Someone checking the forecast, sensors or site readings, then deciding whether to spray, irrigate or send crews out.',
      automated: 'Live data checked continuously against your rules. The call made or recommended, with the reasoning shown.',
    },
  ],
};

// Worked examples: what an automated job looks like from the customer's side. The visitor picks one.
// The numbers are made up, but each has to add up: the first count is the other two together, and the
// last count is how many are in the queue. `npm run check` tests this.
export const examples = {
  heading: 'One job, start to finish',
  intro: 'Pick one, then deal with the three that need you.',
  choose: 'Choose a job',
  queueTitle: 'Waiting for you',
  again: 'Start again',
  note: 'Examples with made-up numbers. You set the limits, so you decide what gets stopped.',
  items: [
    {
      id: 'invoices',
      tab: 'Invoices',
      intro: 'Say 40 supplier invoices come in this week.',
      steps: [
        { count: 40, title: 'come in', body: 'Each one is read as it lands, even when every supplier lays theirs out differently.' },
        { count: 37, title: 'match', body: 'Every line agrees with the order and your price list. They go into your accounts, ready to approve.' },
        { count: 3, title: 'need you', body: 'Something doesn’t add up, so they stop and wait for a person, with the reason.' },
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
          title: 'Nobody seems to have ordered it',
          facts: [
            { label: 'Order number', value: 'Blank' },
            { label: 'Closest match', value: 'None in 90 days' },
          ],
          reason: 'There’s nothing on order to check it against, so it won’t guess.',
          choices: [
            { label: 'Ask the site manager', result: 'Question sent. The answer comes back to you with the invoice.' },
            { label: 'Approve it', result: 'Approved by you and entered in the accounts.' },
          ],
        },
      ],
      done: { title: 'All 40 done. You looked at three.', body: 'Whoever used to key in the other 37 has that time back.' },
    },
    {
      id: 'jobs',
      tab: 'Job costs',
      intro: 'Say your crews finish 60 jobs this week.',
      steps: [
        { count: 60, title: 'finish', body: 'Time on site, travel and the quote are picked up from the systems you already use.' },
        { count: 57, title: 'add up', body: 'Each one is costed and set beside its quote, while you can still do something about it.' },
        { count: 3, title: 'need you', body: 'Something looks off, so they wait for someone who knows the job.' },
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
          title: 'Someone went back and nobody logged it',
          facts: [
            { label: 'Job finished', value: 'Last week' },
            { label: 'Back on site', value: 'Tuesday, 1 h 40 min' },
          ],
          reason: 'It looks like a return visit, so it probably belongs to this job.',
          choices: [
            { label: 'Add it to the job', result: 'Added. The job’s cost now includes the return trip.' },
            { label: 'Leave it out', result: 'Left out, with your decision on the record.' },
          ],
        },
        {
          title: 'There’s no quote to compare it with',
          facts: [
            { label: 'Cost', value: '$1,140' },
            { label: 'Quote', value: 'None found' },
          ],
          reason: 'It can add up the cost, but it can’t tell you whether the job made money.',
          choices: [
            { label: 'Ask the office', result: 'Request sent. The job waits until the quote turns up.' },
            { label: 'Cost it anyway', result: 'Costed, and marked as having no quote.' },
          ],
        },
      ],
      done: { title: 'All 60 costed. You looked at three.', body: 'You know which ones made money, and what to quote differently next time.' },
    },
    {
      id: 'requests',
      tab: 'Requests',
      intro: 'Say 90 requests come in this week, by email, phone and web form.',
      steps: [
        { count: 90, title: 'come in', body: 'Emails, voicemails and forms are all read the same way, as they arrive.' },
        { count: 87, title: 'go to the right person', body: 'Each one is checked against your records and arrives with a short summary.' },
        { count: 3, title: 'need you', body: 'It isn’t sure what to do with these, so it asks.' },
      ],
      queue: [
        {
          title: 'It could belong to two teams',
          facts: [
            { label: 'Asks about', value: 'A refund and a new order' },
            { label: 'Could go to', value: 'Accounts or sales' },
          ],
          reason: 'It fits both, so it hasn’t picked one.',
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
          title: 'It can’t find this customer',
          facts: [
            { label: 'Name', value: 'Not in your records' },
            { label: 'Closest match', value: 'Same address, different name' },
          ],
          reason: 'They could be new, or they could have changed their name.',
          choices: [
            { label: 'They’re new', result: 'New record drafted for you to check.' },
            { label: 'Same customer', result: 'Matched to the record you already have.' },
          ],
        },
      ],
      done: { title: 'All 90 sorted. You looked at three.', body: 'Nobody spent the morning reading the inbox.' },
    },
  ],
};

// The cost calculator. It runs in the visitor's browser; nothing is sent unless they email it to us.
// Verdicts go by the yearly cost: the first one whose `under` it is below, otherwise the last.
export const cost = {
  heading: 'What’s it costing you now?',
  intro: 'Think of one job. Rough numbers are fine.',
  weeks: 48,
  inputs: [
    { id: 'people', label: 'People who do it', min: 1, max: 30, step: 1, value: 5, prefix: '' },
    { id: 'hours', label: 'Hours a week, each', min: 1, max: 30, step: 1, value: 4, prefix: '' },
    { id: 'rate', label: 'Cost of an hour, with overheads', min: 30, max: 120, step: 5, value: 50, prefix: '$' },
  ],
  hoursLabel: 'hours a year',
  moneyLabel: 'a year',
  verdicts: [
    { under: 15000, title: 'Probably leave it.', body: 'Automating a job this size could cost more than it saves. Come back if it grows.', cta: 'Ask us anyway' },
    { under: 40000, title: 'It could go either way.', body: 'It’s worth a call if the job is growing, or if mistakes in it are expensive.', cta: 'Email us these numbers' },
    { under: null, title: 'It’s worth a call.', body: 'A job this size has room to pay for a fixed-price build.', cta: 'Email us these numbers' },
  ],
  note: 'Based on 48 working weeks. This is what the job costs today. How much of that we can take away is what the Automation Check finds out.',
};

// The other ways a business could deal with the same job, and when each is the right call.
export const options = {
  heading: 'What else could you do?',
  intro: 'If it’s worth fixing, there are four other ways to go about it. Sometimes one of them is the right call.',
  items: [
    {
      title: 'Hire someone to fix it',
      body: 'Right if there’s a full-time job in it. Otherwise you need one person who can map a process, connect systems, build with AI and keep it all running. That’s four jobs in one ad.',
    },
    {
      title: 'Buy a bigger system',
      body: 'Right if the one you have can’t do its own job. Otherwise it’s months of moving data and retraining people, and something still has to join it to everything else.',
    },
    {
      title: 'Ask your IT provider',
      body: 'They keep your systems running and secure. Redesigning the work that happens between those systems is a different job, and we’re happy to do it alongside them.',
    },
    {
      title: 'Use the AI you already pay for',
      body: 'Do, for writing, searching and summarising. But a licence doesn’t join your systems up. Someone still has to build that, set the limits and keep it working.',
    },
  ],
  us: {
    title: 'When it’s us',
    points: [
      'The job comes round every week.',
      'It crosses two or more systems you want to keep.',
      'The people doing it were hired for something else.',
    ],
    body: 'If that’s your job, it’s worth a call.',
    cta: 'Book a free first call',
  },
};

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
        'Your job system, accounts and payroll stay put',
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
  aside: 'Already know exactly what you want automated? Skip the Check. One call, then a fixed Sprint quote.',
};

// For procurement and IT teams: what runs where, and what they get in writing.
export const data = {
  heading: 'Data and security',
  intro:
    'Security and AI aren’t a trade-off. We design for both from the first conversation, so you get the benefit of AI and stay in control of your data.',
  rows: [
    {
      name: 'Where your data goes',
      body: 'Before anything goes live you get a data map: what’s touched, where it flows and which country it’s in. Your data is always yours.',
    },
    {
      name: 'AI models',
      body: 'Chosen per job. You know which provider sees which data, and you choose the trade-off between cost, capability and where it runs: overseas, in your own country or on your own hardware.',
    },
    {
      name: 'AI on your own hardware',
      body: 'Where data can’t leave the building, we run AI models on your own equipment and look after them like everything else we build.',
    },
    {
      name: 'Least-privilege access',
      body: 'Every system and AI model sees only what its job needs.',
    },
    {
      name: 'Passwords and keys',
      body: 'In dedicated vaults. Never in code, spreadsheets or email.',
    },
    {
      name: 'Encryption',
      body: 'In transit and at rest, wherever the systems involved support it.',
    },
    {
      name: 'Hosting',
      body: 'Established cloud infrastructure, behind its security and access controls.',
    },
    {
      name: 'Changes',
      body: 'Reviewed and recorded, so there’s always a full history of what we’ve built for you.',
    },
    {
      name: 'In writing',
      body: 'A statement of work with the scope, price, timeline and what “done” means, signed before we start.',
    },
  ],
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
    { title: 'A fixed price, if it is', body: 'You get a fixed quote for an Automation Check, or for the Sprint straight away if the job is already clear.' },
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
        'This website uses privacy-friendly analytics to count visits and see which pages are useful. It doesn’t use cookies or advertising trackers, it doesn’t follow you across other sites, and it has no forms. We don’t build profiles of visitors.',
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
};

export const mailto = (subject?: string, body?: string) => {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : '',
    body ? `body=${encodeURIComponent(body)}` : '',
  ].filter(Boolean);
  return `mailto:${site.email}${params.length ? `?${params.join('&')}` : ''}`;
};
