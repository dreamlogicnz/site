// The six jobs we automate. Each one is a panel on the home page and a page of its own at /jobs/<slug>/.
// `byHand` and `automated` are the short versions for the home page. `steps` pairs what happens today
// with what happens once it's automated, so keep each pair about the same thing.
// `odd` is the awkward cases: what it is, why it's awkward, then how we'd plan for it. Write those as rules
// ("Hold the second one beside the first"), not as features, and keep people making the decisions that stay with them.
// `drawing` picks a picture from src/components/JobDrawing.astro. `example`, where there is one, is an
// id from `examples` in site.ts and puts that worked example on the page.

export interface Job {
  slug: string;
  name: string;
  drawing: 'retype' | 'match' | 'cost' | 'sort' | 'report' | 'live';
  byHand: string;
  automated: string;
  heading: string;
  lead: string;
  steps: [today: string, after: string][];
  odd: [what: string, why: string, then: string][];
  stays: string[];
  example?: 'invoices' | 'jobs' | 'requests';
  live?: boolean; // there's a real one to try on the home page (src/data/reader.ts)
}

export const jobs: Job[] = [
  {
    slug: 'retyping-between-systems',
    name: 'Retyping between systems',
    drawing: 'retype',
    byHand: 'Job sheets and emails keyed into the job system, the accounts and a spreadsheet or two.',
    automated: 'Entered once, everywhere it needs to go.',
    heading: 'Type it in once',
    lead: 'Whoever knows the answer enters it once. It turns up in the job system, the accounts and anywhere else it’s needed, ready to check.',
    steps: [
      ['Keep one system open beside the other and copy across.', 'What goes into one system goes to the others by itself.'],
      ['Set up the same customer in three places.', 'New customers and suppliers are set up once, the same way everywhere.'],
      ['Turn job sheets into timesheets, orders and invoices.', 'They’re drafted for you. A person checks them.'],
      ['Find the typo three weeks later.', 'If two systems disagree, someone’s told that day and shown both versions.'],
    ],
    odd: [
      ['One customer, two names', 'Example Plumbing in one system, Example Plumbing Ltd in the other. Same people, or not?', 'Line up addresses, phone numbers and history, suggest the match, and have a person confirm it once.'],
      ['A box the other system doesn’t have', 'It won’t save without a cost code, and nobody upstream knows what that is.', 'Agree a rule for filling it in. If the rule doesn’t cover it, ask whoever knows.'],
      ['Changed after it was copied', 'The address was fixed in one place. The truck went to the old one.', 'Carry the change through to every copy, and tell whoever’s relying on it.'],
      ['The spreadsheet in the middle', 'One person built it, and only they know which cells not to touch.', 'Sit down with the person who built it, write down what it really does, then build that.'],
      ['The system with no way in', 'No integration and no export. Just a screen and a login.', 'Work through the screen like a person would, with a login of its own.'],
      ['Half an entry', 'Somebody saved it to finish later, then went on leave.', 'If nothing’s happened to it for a while, ask who’s finishing it.'],
    ],
    stays: ['Deciding which system is right when they disagree', 'Checking anything before it goes to a customer', 'Saying who can change what'],
  },
  {
    slug: 'matching-money',
    name: 'Matching money',
    drawing: 'match',
    byHand: 'Invoices and payments matched line by line, with the leftovers chased at month end.',
    automated: 'Only the mismatches reach a person.',
    heading: 'Only see the ones that don’t add up',
    lead: 'Supplier invoices checked against what you ordered, and payments matched to what you’re owed. The ones that agree go through. The rest wait for a person, with the reason.',
    steps: [
      ['Open each email, save the attachment, work out who it’s from.', 'Each invoice is read as it lands, however the supplier lays it out.'],
      ['Key it into the accounts, line by line.', 'It’s drafted in your accounts, ready to approve.'],
      ['Dig out the order and check the prices.', 'Every line is checked against the order and your price list.'],
      ['Email the supplier about the ones that are wrong.', 'The email is drafted with the difference shown, ready for you to send.'],
      ['Spend month end working out what’s left.', 'Payments are matched as they land, so there’s not much left to work out.'],
    ],
    odd: [
      ['Part deliveries', 'You ordered 100, 60 turned up, and they’ve invoiced for 100.', 'Match the 60 that came, hold the other 40, and draft the note asking for a credit.'],
      ['The price that’s different and right', 'You bought enough to get the discount.', 'Put the discount in as a rule, so it stops asking about that one and still asks about the rest.'],
      ['One payment, five invoices', 'The total’s right. Nobody said which five.', 'Look for the five that add up to it. If there’s more than one answer, ask.'],
      ['The credit that comes later', 'It turns up a month after the invoice it fixes.', 'Leave the invoice open, and put the two together when the credit turns up.'],
      ['The same invoice twice', 'Once by email, once with the statement.', 'Hold the second one beside the first, before anybody pays it.'],
      ['The extra line', 'Freight, fuel or a pallet charge that was never on the order.', 'Let small ones through, up to a limit you set. Anything over waits for you.'],
    ],
    stays: ['Approving what gets paid', 'Deciding what to query', 'Setting the limits, like how far over is too far'],
    example: 'invoices',
  },
  {
    slug: 'job-costs',
    name: 'Knowing what a job cost',
    drawing: 'cost',
    byHand: 'Hours, travel and materials added up from three different systems, if anyone gets to it.',
    automated: 'Every job costed, beside the price you quoted.',
    heading: 'Know what each job cost while it still matters',
    lead: 'Time, travel, materials and the quote, side by side for every job. You find out which work makes money before you’ve quoted the next one the same way.',
    steps: [
      ['Collect timesheets and chase the missing ones.', 'Time on site comes from the systems your crews already use.'],
      ['Guess the travel, or leave it out.', 'Travel and vehicle costs are worked out for each job.'],
      ['Split supplier invoices across jobs.', 'Materials go to the job they were bought for.'],
      ['Add it up in a spreadsheet, if anyone gets to it.', 'Every job is costed and set beside its quote.'],
      ['Find out at year end which work made money.', 'You see which kinds of work make money as you go.'],
    ],
    odd: [
      ['Two jobs, one trip', 'Somebody has to decide which job pays for the drive.', 'Split the drive by a rule you choose, and write the rule on the job.'],
      ['The visit nobody logged', 'They went back for an hour on Tuesday.', 'If somebody was on site, ask which job it belongs to.'],
      ['Parts off the van', 'Used today, bought in March.', 'Charge them to the job they were used on, at what you paid for them.'],
      ['The van parked on site all weekend', 'That isn’t two days of labour.', 'Check the hours against timesheets and working days before counting any of them.'],
      ['Work agreed on the spot', 'It was never quoted, so there’s nothing to compare it with.', 'Cost it, mark it as having no quote, and send it to whoever agreed it.'],
      ['The learner', 'Two people on site. The customer’s only paying for one.', 'Put both sets of hours in the cost and one on the bill, if that’s how you do it.'],
    ],
    stays: ['Deciding what to charge', 'Talking to the crew when a job runs over', 'Saying how far over is worth a look'],
    example: 'jobs',
  },
  {
    slug: 'sorting-what-comes-in',
    name: 'Sorting what comes in',
    drawing: 'sort',
    byHand: 'Emails, calls and web forms, read and sorted by a person.',
    automated: 'Checked, summarised and sent on before anyone opens them.',
    heading: 'Requests read, and sent to the right person',
    lead: 'Emails, voicemails and web forms are read as they arrive, checked against your records and passed on with a short summary. The urgent ones go first.',
    steps: [
      ['Someone reads the inbox, first thing and all day.', 'Everything is read as it arrives, day or night.'],
      ['Look up who they are and what they’ve had before.', 'Their record and history come with it.'],
      ['Work out whose job it is and forward it.', 'It goes to the right person, with a two-line summary.'],
      ['Type it into the job system.', 'The job is drafted, ready to check.'],
      ['Hope the urgent one isn’t at the bottom.', 'Anything that looks urgent is flagged first.'],
    ],
    odd: [
      ['Two requests in one email', 'A refund and a new order. Two teams, one message.', 'Split it in two. Each team gets its half and can see the other.'],
      ['A reply to an old thread', 'The subject says March. The message is about today.', 'Read the newest message first, and use the rest as background.'],
      ['A photo and no words', 'Somebody has to work out what they’re looking at.', 'Look up who sent it, describe what’s in it, and ask them one question.'],
      ['The same person, three ways', 'They emailed, rang and filled in the form.', 'Put all three together as one request, with the newest details on top.'],
      ['The complaint that reads like a question', '“Is someone coming today?”', 'Check whether they were booked for today. If nobody’s turned up, it goes to the top.'],
      ['Not yours at all', 'It was meant for someone else, and they need to know.', 'Draft a short reply to say so, for a person to send.'],
    ],
    stays: ['Talking to the customer', 'Anything upset, sensitive or unusual', 'Saying what counts as urgent'],
    example: 'requests',
    live: true,
  },
  {
    slug: 'pulling-reports-together',
    name: 'Pulling reports together',
    drawing: 'report',
    byHand: 'Monthly reports and compliance records pieced together from several systems.',
    automated: 'Drafted as things change, for a person to sign off.',
    heading: 'Start from a finished draft',
    lead: 'Monthly reports, board papers and compliance records, gathered from your systems as things change and drafted for a person to review and sign off.',
    steps: [
      ['Ask four people for their numbers.', 'The numbers are gathered from your systems as they change.'],
      ['Export, paste, fix the formatting.', 'The report is drafted in the layout you already use.'],
      ['Find out two versions don’t agree.', 'Every figure shows where it came from.'],
      ['Write the commentary the night before.', 'What’s changed since last time is picked out for you to explain.'],
      ['Do it all again next month.', 'Next month’s is already filling in.'],
    ],
    odd: [
      ['Two systems that count differently', 'One counts a job when it’s booked. The other waits until it’s finished.', 'You pick which one counts, and the report says so underneath.'],
      ['The number that changes afterwards', 'March was right when you sent it. It isn’t now.', 'Keep the version you sent, and show what’s moved in the next one.'],
      ['Nothing from one site', 'Is that zero, or late?', 'Don’t fill the gap with a guess. Say it’s missing, and nudge the site.'],
      ['The footnote', 'Everybody knows why July looks odd, except the person reading it.', 'Keep the note with the number, so it turns up wherever July does.'],
      ['The definition that moved', '“Active customer” meant something else last year.', 'Count both years the same way, with the old figure beside it.'],
      ['The one-off', 'Someone’s asked for it by region, just this once.', 'Draw up that one from the same numbers, and leave the usual report alone.'],
    ],
    stays: ['Saying what the numbers mean', 'Signing it off', 'Choosing who sees it'],
  },
  {
    slug: 'deciding-from-live-data',
    name: 'Deciding from live data',
    drawing: 'live',
    byHand: 'Someone checking the forecast and the sensors, then deciding whether to spray, irrigate or send crews out.',
    automated: 'The call made or recommended, with the reasons shown.',
    heading: 'Make the call on time, and see why',
    lead: 'Forecasts, sensors and site readings checked against your rules all day. The call is recommended, or made within limits you set, with the reasons written down.',
    steps: [
      ['Check the forecast, the sensors and the site, one at a time.', 'They’re all checked together, all day.'],
      ['Weigh it up against what’s worked before.', 'It’s weighed against the rules you’ve given it.'],
      ['Make the call and ring everyone.', 'The call is recommended, or made within your limits, and the right people are told.'],
      ['Try to remember why, afterwards.', 'The reasons are written down every time.'],
    ],
    odd: [
      ['The sensor that’s stuck', 'It’s said 14.2 degrees since Tuesday.', 'Ignore a reading that hasn’t moved for too long, and ask somebody to look at it.'],
      ['The forecast that moves', 'You decided at six. It changed at seven.', 'Check again right up to the time, and say so if the answer changes.'],
      ['Rules that disagree', 'Dry enough to spray. Too windy to spray.', 'The cautious one wins, and you’re told which rule stopped it.'],
      ['No signal', 'The site’s gone quiet. Is it fine, or is the battery flat?', 'Don’t take silence as fine. Hold off, and say why.'],
      ['The long weekend', 'It’s the right day to do it, and there’s nobody there.', 'Know who’s on, and ask them the day before.'],
      ['The one-off exception', 'Not that paddock. Not this week.', 'Take it with an end date, so it doesn’t carry on into next season by accident.'],
    ],
    stays: ['Setting the rules and the limits', 'Anything where someone could get hurt', 'Overruling it, any time'],
  },
];

// The words that are the same on every job page.
export const jobPage = {
  back: 'What we automate',
  today: 'By hand today',
  after: 'Once it’s automated',
  example: 'See a week of it',
  exampleIntro: 'Made-up numbers, but ordinary ones. Try three of the ones that need you.',
  live: 'Those are made up, but there’s a real one on the home page.',
  liveLink: 'Write it a message',
  odd: 'The odd cases are the real work',
  oddIntro: 'A demo takes an afternoon. These are what we go looking for first, because they’re what break it. Under each is how we’d plan for it. Yours will be different.',
  stays: 'What stays with you',
  needs: 'What we’d need from you',
  needsList: [
    'Someone who knows the job, to walk us through it and answer questions',
    'Access to the systems it touches, read-only to begin with',
    'A couple of past weeks to test on, and about half a day to check the results with us',
  ],
  end: { heading: 'Is this your job?', body: 'Tell us how it works at your place. We’ll tell you honestly whether it’s worth automating.', cost: 'Work out what it costs you' },
};
