// The six jobs people ask about most. Each one is a panel on the home page and a page of its own at /jobs/<slug>/.
// `byHand` and `automated` are the short versions for the home page. `steps` pairs what happens today
// with what happens once it's automated, so keep each pair about the same thing.
// `odd` is the awkward cases: what it is, the situation, then what we'd do about it. Start those with "We'd", because
// they're how we'd plan for it and not features of a product. Keep people making the decisions that stay with them.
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
  odd: [what: string, situation: string, plan: string][];
  stays: string[];
  example?: 'invoices' | 'jobs' | 'requests';
}

export const jobs: Job[] = [
  {
    slug: 'retyping-between-systems',
    name: 'Retyping between systems',
    drawing: 'retype',
    byHand: 'Job sheets and emails keyed into the job system, the accounts and a spreadsheet or two.',
    automated: 'Entered once, everywhere it needs to go.',
    heading: 'Type it in once',
    lead: 'Information is entered once, then goes to the job system, the accounts and anywhere else it’s needed, ready to check.',
    steps: [
      ['Information is copied from one system to another by hand.', 'What goes into one system goes to the others automatically.'],
      ['The same customer is set up in several places.', 'New customers and suppliers are set up once, the same way everywhere.'],
      ['Job sheets are typed up as timesheets, orders and invoices.', 'They’re drafted for you, ready for a person to check.'],
      ['Mistakes turn up weeks later.', 'If two systems disagree, someone’s told that day and shown both versions.'],
    ],
    odd: [
      ['One customer, two names', 'It’s Example Plumbing in one system and Example Plumbing Ltd in the other.', 'We’d compare addresses, phone numbers and history, suggest the match, and have a person confirm it once.'],
      ['A field the other system doesn’t have', 'The accounts won’t save without a cost code, and the job system doesn’t have one.', 'We’d agree a rule for filling it in, and ask a person when the rule doesn’t cover it.'],
      ['A change made in one place', 'A customer’s address is updated in one system but not the others.', 'We’d carry the change through to every system and tell the people who need to know.'],
      ['The spreadsheet in the middle', 'One person built it, and only they know how it works.', 'We’d sit down with them, write down what it does, then build that.'],
      ['A system with no integration', 'There’s no way to connect to it or export from it.', 'We’d work through the screens like your team does, with a separate login.'],
      ['A half-finished entry', 'Someone saved it to finish later, then went on leave.', 'We’d flag it after a few days and ask who’s finishing it.'],
    ],
    stays: ['Deciding which system is right when they disagree', 'Checking anything before it goes to a customer', 'Deciding who can change what'],
  },
  {
    slug: 'matching-money',
    name: 'Matching money',
    drawing: 'match',
    byHand: 'Invoices and payments matched line by line, with the leftovers chased at month end.',
    automated: 'Only the mismatches reach a person.',
    heading: 'Only deal with the ones that don’t match',
    lead: 'Supplier invoices are checked against what you ordered, and payments are matched to what you’re owed. The ones that match are ready to approve. The rest wait for a person, with the reason.',
    steps: [
      ['Someone opens each email, saves the attachment and works out who it’s from.', 'Each invoice is read as it arrives, however the supplier lays it out.'],
      ['It’s keyed into the accounts, line by line.', 'It’s drafted in your accounts, ready to approve.'],
      ['Someone finds the order and checks the prices.', 'Every line is checked against the order and your price list.'],
      ['Suppliers are emailed about the ones that are wrong.', 'The email is drafted with the difference shown, ready for you to send.'],
      ['Month end is spent working out what’s left.', 'Payments are matched as they come in, so there’s less to sort out at month end.'],
    ],
    odd: [
      ['Part deliveries', 'You ordered 100, 60 arrived, and the supplier has invoiced for 100.', 'We’d match the 60, hold the other 40, and draft a request for a credit.'],
      ['A discount', 'The price doesn’t match because you ordered enough to get a better one.', 'We’d add the discount as a rule, so it isn’t flagged every time.'],
      ['One payment for five invoices', 'The total’s right, but nobody said which invoices it covers.', 'We’d look for the invoices that add up to it, and ask if there’s more than one answer.'],
      ['A credit that comes later', 'It arrives a month after the invoice it belongs to.', 'We’d keep the invoice open and match the two when the credit arrives.'],
      ['The same invoice twice', 'It comes once by email and again with the statement.', 'We’d hold the second one before anyone pays it.'],
      ['Extra charges', 'There’s freight, fuel or a pallet charge that wasn’t on the order.', 'We’d let small ones through up to a limit you set, and hold anything over it.'],
    ],
    stays: ['Approving what gets paid', 'Deciding what to query', 'Setting the limits, such as how far over is too far'],
    example: 'invoices',
  },
  {
    slug: 'job-costs',
    name: 'Knowing what a job cost',
    drawing: 'cost',
    byHand: 'Hours, travel and materials added up from several systems, when someone has time.',
    automated: 'Every job costed, beside the price you quoted.',
    heading: 'Know what each job really cost',
    lead: 'Time, travel and materials are added up for every job and set beside the quote, so you can see which work makes money before you quote the next one.',
    steps: [
      ['Someone collects the timesheets and chases the missing ones.', 'Time on site comes from the systems your crews already use.'],
      ['Travel is estimated, or left out.', 'Travel and vehicle costs are worked out for each job.'],
      ['Supplier invoices are split across jobs by hand.', 'Materials go to the job they were bought for.'],
      ['It’s added up in a spreadsheet, when someone has time.', 'Every job is costed and set beside its quote.'],
      ['You find out at year end which work made money.', 'You can see which kinds of work make money as you go.'],
    ],
    odd: [
      ['Two jobs, one trip', 'Someone has to decide which job pays for the travel.', 'We’d split it by a rule you choose, and note the rule on the job.'],
      ['A visit nobody logged', 'Someone went back for an hour on Tuesday and didn’t record it.', 'If your records show someone was on site, we’d ask which job it belongs to.'],
      ['Parts from stock', 'They were bought in March and used today.', 'We’d charge them to the job they were used on, at the price you paid.'],
      ['A van parked on site all weekend', 'It looks like two days of work, and it isn’t.', 'We’d check the hours against timesheets and working days before counting them.'],
      ['Extra work agreed on site', 'It was never quoted, so there’s nothing to compare it with.', 'We’d cost it, mark it as unquoted, and send it to whoever agreed to it.'],
      ['Apprentice hours', 'Two people were on site, but the customer’s only paying for one.', 'We’d count both in the cost and charge for one, if that’s how you do it.'],
    ],
    stays: ['Deciding what to charge', 'Talking to the crew when a job runs over', 'Deciding how far over is worth a look'],
    example: 'jobs',
  },
  {
    slug: 'sorting-what-comes-in',
    name: 'Sorting what comes in',
    drawing: 'sort',
    byHand: 'Emails, calls and web forms, read and sorted by a person.',
    automated: 'Checked, summarised and sent on before anyone opens them.',
    heading: 'Requests read, and sent to the right person',
    lead: 'Emails, voicemails and web forms are read as they arrive, checked against your records and passed on with a short summary. Urgent ones go first.',
    steps: [
      ['Someone reads the inbox, first thing and all day.', 'Everything is read as it arrives, day or night.'],
      ['They look up who it’s from and what’s happened before.', 'The customer’s record and history come with it.'],
      ['They work out who should deal with it and forward it.', 'It goes to the right person, with a short summary.'],
      ['Someone types it into the job system.', 'The job is drafted, ready to check.'],
      ['An urgent one can sit unread.', 'Anything that looks urgent is flagged first.'],
    ],
    odd: [
      ['Two requests in one email', 'It asks about a refund and a new order, for two different teams.', 'We’d split it, so each team gets its part and can see the other.'],
      ['A reply to an old email', 'The subject line is from March, but the message is about today.', 'We’d read the newest message first and use the rest as background.'],
      ['A photo with no message', 'Someone has to work out what it shows.', 'We’d look up who sent it, describe what’s in it, and draft a question back to them.'],
      ['The same request three times', 'The customer emailed, rang and filled in the form.', 'We’d put all three together as one request.'],
      ['A complaint that reads like a question', '“Is someone coming today?”', 'We’d check whether they were booked for today. If nobody’s been, it goes to the top.'],
      ['A message meant for someone else', 'It isn’t for your business, and the sender needs to know.', 'We’d draft a short reply for a person to send.'],
    ],
    stays: ['Talking to the customer', 'Anything sensitive or unusual', 'Deciding what counts as urgent'],
    example: 'requests',
  },
  {
    slug: 'pulling-reports-together',
    name: 'Pulling reports together',
    drawing: 'report',
    byHand: 'Monthly reports and compliance records pieced together from several systems.',
    automated: 'Drafted from your systems, for a person to sign off.',
    heading: 'Start from a finished draft',
    lead: 'Monthly reports, board papers and compliance records are drafted from your own systems, ready for a person to review and sign off.',
    steps: [
      ['Several people are asked for their numbers.', 'The numbers are gathered from your systems as they change.'],
      ['They’re exported, pasted and reformatted.', 'The report is drafted in the layout you already use.'],
      ['Two versions don’t agree, and someone has to find out why.', 'Every figure shows where it came from.'],
      ['The commentary is written the night before.', 'What’s changed since last time is picked out for you to explain.'],
      ['It all starts again next month.', 'Next month’s report is already under way.'],
    ],
    odd: [
      ['Two systems that count differently', 'One counts a job when it’s booked, and the other when it’s finished.', 'You’d choose which one to use, and we’d say so in the report.'],
      ['A number that changes afterwards', 'March was right when you sent it, but it’s been corrected since.', 'We’d keep the version you sent and show what’s changed in the next one.'],
      ['Nothing from one site', 'It could be zero, or it could be late.', 'We’d show it as missing rather than guess, and remind the site.'],
      ['A figure that needs explaining', 'Your team knows why July looks different, but the reader doesn’t.', 'We’d keep the note with the figure, so it appears wherever July does.'],
      ['A definition that’s changed', '“Active customer” meant something else last year.', 'We’d count both years the same way and show the old figure beside it.'],
      ['A one-off request', 'Someone wants it by region, just this once.', 'We’d draft that version from the same numbers and leave the usual report alone.'],
    ],
    stays: ['Deciding what the numbers mean', 'Signing it off', 'Choosing who sees it'],
  },
  {
    slug: 'deciding-from-live-data',
    name: 'Deciding from live data',
    drawing: 'live',
    byHand: 'Someone checking the forecast and the sensors, then deciding whether to spray, irrigate or send crews out.',
    automated: 'The call made or recommended, with the reasons shown.',
    heading: 'Make the call on time, with the reasons shown',
    lead: 'Forecasts, sensors and site readings are checked against your rules all day. The decision is recommended, or made within limits you set, and the reasons are recorded.',
    steps: [
      ['Someone checks the forecast, the sensors and the site, one at a time.', 'They’re all checked together, all day.'],
      ['They weigh it up against what’s worked before.', 'It’s weighed up against the rules you’ve given it.'],
      ['They make the call and ring everyone.', 'The decision is recommended, or made within your limits, and the right people are told.'],
      ['The reasons aren’t always written down.', 'The reasons are recorded every time.'],
    ],
    odd: [
      ['A sensor that’s stuck', 'It’s shown 14.2 degrees since Tuesday.', 'We’d ignore a reading that hasn’t moved for too long, and ask someone to check it.'],
      ['A forecast that changes', 'You decided at six, and the forecast changed at seven.', 'We’d keep checking right up to the time, and tell you if the answer changes.'],
      ['Rules that disagree', 'It’s dry enough to spray, but too windy.', 'We’d go with the more cautious rule, and tell you which one it was.'],
      ['No signal from a site', 'It could be fine, or the battery could be flat.', 'We’d hold off rather than assume it’s fine, and tell you why.'],
      ['Public holidays', 'It’s the right day to do it, but nobody’s working.', 'We’d keep track of who’s on, and ask them the day before.'],
      ['A temporary exception', 'You don’t want that paddock done this week.', 'We’d set it with an end date, so it doesn’t carry on by mistake.'],
    ],
    stays: ['Setting the rules and the limits', 'Anything where someone could get hurt', 'Overruling it at any time'],
  },
];

// The words that are the same on every job page.
export const jobPage = {
  back: 'What we automate',
  today: 'By hand today',
  after: 'Once it’s automated',
  example: 'An example week',
  exampleIntro: 'Try three of the ones that need a person.',
  odd: 'The awkward cases',
  oddIntro: 'Every job has exceptions, and they’re what break an automation if nobody plans for them. Here are some common ones, and what we’d do about each. Yours will be different.',
  stays: 'What stays with you',
  needs: 'What we’d need from you',
  needsList: [
    'Someone who knows the job, to walk us through it and answer questions',
    'Access to the systems it touches, read-only to begin with',
    'A couple of past weeks to test on, and about half a day to check the results with us',
  ],
  end: { heading: 'Does this sound familiar?', body: 'Tell us how it works at your place. We’ll tell you honestly whether it’s worth automating.', cost: 'Work out what it costs you' },
};
