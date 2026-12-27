// Long-form case-study content, condensed from each repo's docs/CASE_STUDY.md (real, not invented).
export interface Case {
  problem: string;
  role: string;
  decisions: { t: string; d: string }[];
  results: string[];
  next: string[];
  shots?: { src: string; alt: string; mobile?: boolean }[];
  ci?: { badge: string; url: string };
  wrong: string[];
  /** Optional walkthrough video: put the file in public/video/ and set src (and optional poster). Renders nothing until set. */
  video?: { src: string; poster?: string };
}

export const cases: Record<string, Case> = {
  'oja-ledger': {
    problem:
      'A provisions seller in a Nigerian market may take 40 payments a day across cash, transfer and POS, sell on credit and restock weekly. At month end she can say roughly what came in, but not her profit, her VAT, or whether she qualifies for the 0% small-company tax rate. Existing tools assume reliable internet, a laptop and an accountant’s vocabulary. The goal: books that are correct by construction, kept on a phone, usable with no network, in plain language.',
    role: 'Solo project: product, design, accounting engine, tests and deployment.',
    decisions: [
      { t: 'Real double-entry, hidden from the user', d: 'Every tap becomes a balanced journal entry over a small chart of accounts, so credit sales, VAT and owner drawings all work and a balance sheet is possible. The UI never says “debit”; an accountant can export everything as CSV.' },
      { t: 'Whole kobo, never floats', d: 'Every amount is an integer number of kobo behind a branded Kobo type, so TypeScript blocks a stray float. VAT is stored in basis points and split so net + VAT always equals the gross price.' },
      { t: 'Prove the rules with property-based tests', d: 'On every push, CI builds 200 random trading histories and asserts the trial balance balances, assets equal liabilities plus equity, reversals restore every account, and six kinds of tampering are caught.' },
      { t: 'Make tampering visible with a hash chain', d: 'Each entry stores a SHA-256 hash that includes the previous entry’s hash. Changing one naira in an old entry breaks every later link, and the app re-verifies the chain on open.' },
      { t: 'Append-only, with reversals', d: 'No edit and no delete. A mistake is fixed by a linked mirror-image entry and the original stays visible, crossed out, the way real accounting systems work.' },
      { t: 'It looks like the book they already use', d: 'Traders keep exercise books, so the app is one: ruled lines, a red margin, blue ink in and red ink out. The hash chain is drawn as stitching, and the first page hands you Tipp-Ex and dares you to change an amount.' },
      { t: 'Offline-first and atomic', d: 'The book lives in IndexedDB. Each save writes the entries and the new chain head in one transaction, and a service worker lets the app open with no network.' },
    ],
    results: [
      '29 automated tests in CI, including 4 ledger invariants each checked against 200 generated trading histories on every push',
      'Strict TypeScript (strict, noUncheckedIndexedAccess) with no any',
      'Zero runtime dependencies beyond React; about 68 kB of JavaScript after gzip',
    ],
    next: ['Sync across devices using the existing hash-linked log', 'Encrypted cloud backup with a PIN-derived key', 'Inventory by item so cost of goods sold is calculated', 'Review of the tax logic by a Nigerian chartered accountant'],
    ci: { badge: 'https://github.com/peterafolabi-dev/oja-ledger/actions/workflows/ci.yml/badge.svg', url: 'https://github.com/peterafolabi-dev/oja-ledger/actions/workflows/ci.yml' },
    wrong: [
      'My own test had a bug. The first property-test run found a signed-zero (−0) bug in my reversal test. Hand-written example tests would never have hit it.',
      'Tamper-evident is not tamper-proof. Someone with the device could recompute the whole chain. The fingerprint only protects the owner if it is written down somewhere else, which is exactly what the demo above shows.',
      'I assumed two tabs could fork the chain. They cannot, because entry numbers are unique keys and the second save is rejected whole. I only proved that with a test later, and added a clear message plus cross-tab reload.',
      'Browsers can silently clear site storage. The app now asks for persistent storage and tells the owner whether it was granted, but a CSV export is still the real backup.',
      'No sync yet. One device is the source of truth, so losing the phone without an export loses the book.',
    ],
    shots: [
      { src: '/img/oja-today.jpg', alt: 'Oja Ledger Today screen with sales, profit and VAT' },
      { src: '/img/oja-journal.jpg', alt: 'Oja Ledger journal with sealed entries' },
      { src: '/img/oja-reports.jpg', alt: 'Oja Ledger reports and tax check' },
      { src: '/img/oja-sealed.jpg', alt: 'Oja Ledger hash-chain fingerprint' },
      { src: '/img/oja-record-mobile.jpg', alt: 'Recording a sale on a phone', mobile: true },
    ],
  },
  'travel-stays': {
    problem:
      'Travellers in Nigeria book short stays mostly through WhatsApp and Instagram: they send money to a stranger and hope the apartment exists. Hosts can’t easily prove they are legitimate, take payment in naira, or stop two people booking the same weekend. The brief was a marketplace for travellers, hosts and tour guides where money, dates and identity can be trusted.',
    role: 'Co-built with a partner during my MALhub industrial training (Aug to Oct 2026). I owned the React front end, Supabase back end, payments and CI.',
    decisions: [
      { t: 'Two guests, same weekend, same second', d: 'A “is the date free?” check followed by an insert has a race. I moved the guarantee into Postgres with an exclusion constraint on listing and date range, so a double booking is impossible, not merely unlikely.' },
      { t: '“The popup said success” is not proof', d: 'The Paystack popup runs in the browser, so anyone can fake it. A server-side Edge Function asks Paystack directly and only accepts the payment when the status, the exact amount to the kobo and the NGN currency all match.' },
      { t: 'Prices come from the server', d: 'create_booking reads the nightly price and cleaning fee from the listing and computes nights, fee and total in SQL, then the charge uses exactly that total. A guest can change what they see, not what they pay.' },
      { t: 'Users can only touch their own rows', d: 'Every table has row-level security and writes go through security-definer functions that check the signed-in user, so the rules hold even if someone calls the API directly.' },
      { t: 'Show the rule, don’t explain it', d: 'The front page is a hotel key board. Each night is a key, and a taken key leaves an empty hook. You can race seven pretend guests for one night, and the page says plainly that the race is pretend and where the real test runs.' },
      { t: 'Trust before visibility', d: 'ID documents sit in a private bucket only admins can read. A host’s listings show Verified only after admin approval, and any listing can be reported and paused immediately.' },
    ],
    results: [
      'Live on Vercel with demo data for stays in all 36 states and the FCT, plus tours',
      'The payment decision is a pure function covered by 11 unit tests, including underpaying by one kobo and the wrong currency',
      'CI on every push: lint, production build, the payment tests, and a database job that builds a fresh Postgres 16 from the real migrations and checks overlap, a same-instant race (8 sessions, exactly one winner), row-level security and hold expiry',
      'Payments run in Paystack test mode; shipped with code reviews from the MALhub engineering team',
    ],
    next: ['Hold host payouts until check-in with Paystack split payments', 'Run the database tests against the Supabase CLI’s local stack (real auth and storage) instead of my small stand-ins', 'Row-level-security tests for the tours tables as well as stays'],
    ci: { badge: 'https://github.com/peterafolabi-dev/travel-stays/actions/workflows/ci.yml/badge.svg', url: 'https://github.com/peterafolabi-dev/travel-stays/actions/workflows/ci.yml' },
    wrong: [
      'The headline claim had no test. “The database refuses double bookings” was only true by reading the SQL. There is now a CI job that builds Postgres from the real migrations and proves it, including a same-instant race.',
      'Unpaid holds never expired. Each traveller was capped at 3 unpaid holds, but a hold lasted forever. Migration 019 releases unpaid stays after 72 hours and never touches paid ones or one being paid right now.',
      'If a guest closes the tab right after paying, only the browser call confirmed the payment. I wrote a signature-checked Paystack webhook as a second path.',
      'Two of those fixes (hold expiry and the webhook) are in the repo and tested, but not yet switched on for the live demo project. They need the migration run and the function deployed.',
      'Host payouts are not held until check-in, and refunds are recorded for an admin to process by hand. Paystack is in test mode.',
    ],
  },
  redcart: {
    problem:
      'Small electronics sellers in Nigeria run their shops over WhatsApp: prices change in chats, orders get lost, and a customer has to trust a screenshot of a transfer. RedCart gives them a real storefront and order flow, and keeps the part customers enjoy: you still bargain, with Madam Risi.',
    role: 'Solo project: Django REST backend, two frontends, payment flow, tests and deployment.',
    decisions: [
      { t: 'Her lowest price stays on the server', d: 'The bargaining rules run in Django and the state sits in the session. The browser only gets what she says and her current offer, so nobody can open the developer tools and read her limit. The price you agree is the price at checkout.' },
      { t: 'Never trust the browser about payments', d: 'After Paystack redirects back, the server calls Paystack’s verify endpoint itself and compares the amount and reference with the order before marking anything paid. A customer cannot mark an order paid by editing a request.' },
      { t: 'One way to settle a payment', d: 'The browser callback and the Paystack webhook both go through the same settle function, so a payment still counts if the customer closes the tab.' },
      { t: 'No double credit', d: 'Referral rewards are paid into wallets inside a database transaction with select_for_update, so two requests at the same moment cannot pay the same reward twice.' },
      { t: 'An assistant that does not lie', d: 'Order status, stock and prices come from the database, not the model. Policy answers are retrieved from real policy documents, the bot must never claim to have added something to the cart or invent a discount, and a script re-runs guardrail and retrieval checks after changes.' },
      { t: 'Two frontends, one source of truth', d: 'A Next.js and TypeScript storefront reads the same catalogue through the Django API, so prices and stock cannot drift between the two.' },
      { t: 'Fake reviews without punishing real customers', d: 'Each review gets a fraud score from signals like near-duplicate text, a burst on one product, brand-new accounts and generic text with an extreme rating. Only high-confidence fraud is hidden; borderline reviews stay public and are flagged for staff.' },
    ],
    results: [
      '135 Django tests pass in CI. 1,500 random buyers tried to beat Madam Risi and none got below her lowest price',
      'Payment tests cover the bad cases (wrong amount, replayed reference, failed payment)',
      'Moved from Render to Vercel with a Neon Postgres database',
      'Payments run in Paystack test mode only; no real money moves',
    ],
    next: ['Store money as whole kobo instead of float naira', 'Embeddings for product search instead of keyword matching'],
    wrong: [
      'The amount-mismatch branch of my payment check had no test. I found that while writing this page and added tests for it, then checked they fail when the check is removed.',
      'Amounts are float naira rounded to two places. That is fine for a demo and wrong for a ledger; Oja Ledger uses whole kobo for exactly this reason.',
      'The payment logic used to live inside a view, which made it hard to test. It now has its own file that the callback and the webhook share.',
    ],
  },
  studyflow: {
    problem:
      'Students juggle courses, deadlines and revision with a mix of notes apps and calendars, and nothing tells them what to study next. StudyFlow puts courses, tasks and study sessions in one place and adds an AI study coach.',
    role: 'Solo project: Django backend, templates and JavaScript, AI integration, tests and deployment.',
    decisions: [
      { t: 'The coach works from the student’s own data', d: 'The AI coach is given the student’s real courses and tasks, so its suggestions refer to things that exist rather than generic advice.' },
      { t: 'Say when the AI is not configured', d: 'If no AI key is set, the app says so instead of returning a made-up reply.' },
      { t: 'Everything is scoped to the signed-in user', d: 'Every query filters by the current user, and the tests check one student cannot read another’s records.' },
      { t: 'Uploads are judged by their bytes', d: 'A file renamed from .exe to .pdf is rejected because the server reads its first bytes, not its name. Accepted files are stored under a random name.' },
      { t: 'AI output is untrusted input', d: 'Model replies can contain HTML, so they are sanitised with DOMPurify before they reach the page, and expensive AI features are rate-limited per student.' },
      { t: 'One window for each night', d: 'The front page asks when you start reading and shows a hostel block with the time your light goes off each night. Inside, the student’s last seven days are the same windows, lit by the minutes they really studied.' },
      { t: 'Retention is measured, not guessed', d: 'The admin page has an activation funnel, from signing up to coming back, plus week-one retention, so the next fix is picked from data.' },
    ],
    results: [
      '550+ Django tests run in CI on every push, and 438 people have signed up (376 active in 30 days, 27% week-one retention, 18 Nov to 17 Dec 2026)',
      'Free-tier hosting: the first request after idle takes about 30 seconds while the server wakes up',
    ],
    next: ['Reminders by email', 'Better handling of the cold start'],
    wrong: [
      'The free-tier cold start makes the first impression slow. A cheap warm-up would help.',
    ],
  },
  logitrack: {
    problem:
      'A road floods, and a small delivery company finds out from an angry phone call. LogiTrack puts every truck on a 3D map of Nigeria’s real main roads. Report the flood once and each truck turns back, goes round or waits, and every arrival time changes with it.',
    role: 'Solo project: Django app, route-finding, 3D map, background jobs, tests and deployment.',
    decisions: [
      { t: 'Plan by time, not distance', d: 'Dijkstra runs on arrival times. Drivers park from 20:00 to 05:00, and a road that opens at 14:00 can be worth waiting for, so the best road depends on when you reach it.' },
      { t: 'Build the map from open data', d: 'A script turns Natural Earth lines into a road network: it cuts lines where they cross, joins ends that nearly touch and places 75 towns. A test keeps trip lengths within 12% of the real ones.' },
      { t: 'Trucks never jump', d: 'A trip is a list of road pieces with times. When a road closes, the part already driven stays and only the rest is planned again, even from the middle of a road.' },
      { t: 'Two brains that must agree', d: 'The browser runs its own copy of the route-finder so the game answers at once. A test compares it with the Python one on 60 random trips with floods.' },
      { t: 'The game knows the best score', d: 'On the front page you try to stop the yellow truck. The fewest floods needed is worked out with max-flow min-cut.' },
      { t: 'Businesses never see each other', d: 'Each one only reaches its own shipments, exports and imports. The public tracking page leaves out signatures and photos, which sit behind links that last five minutes.' },
    ],
    results: [
      'No map library and no routing library: the route-finding is about 400 lines of Python',
      'Tests cover the roads, status changes, separate businesses, CSV imports, signed webhooks and link expiry',
      'The live demo has no permanent database. It resets every few hours and sends no email',
    ],
    next: ['GPS from the driver’s phone', 'Live traffic, not only average speeds', 'Run the full setup with Postgres, a Redis worker and file storage as the public demo'],
    wrong: [
      'The open map data was missing three highways. I had to add them by hand.',
      'There is no GPS. Positions are worked out from departure time, road length and driver check-ins, and the site says so.',
      'Email invitations only reach people once a mail server is set up. The demo does not send them.',
    ],
  },
  spendwise: {
    problem:
      'Most budget apps show you a pie chart of money that is already gone. SpendWise answers the question people really ask: when will sapa catch me? It reads your own records, names the day, and helps you push it back.',
    role: 'Solo project: Django app, forecast, sentence reader, passkeys, tests and deployment.',
    decisions: [
      { t: 'Walk forward one day at a time', d: 'The forecast starts from your balance and takes away your usual spending, plus each bill on the day it is due. The first day it reaches zero is the answer.' },
      { t: 'Read the way people type', d: '“2k shawarma, 500 okada yesterday” becomes two records with amounts, dates and categories. It learns categories from your own past notes.' },
      { t: 'No AI in the maths', d: 'The forecast, the sentence reader and the patterns are plain arithmetic, so every number can be explained. The optional money coach gets totals, never your list of transactions.' },
      { t: 'Decimal money, not floats', d: 'Balances and budgets use Python Decimal, with a test for the arithmetic.' },
      { t: 'Passkeys checked on the server', d: 'WebAuthn challenges and signatures are verified server-side, and a test makes sure a bad one does not log anyone in.' },
      { t: 'CSV that is safe to open', d: 'Export escapes cells that start with =, +, - or @ so a spreadsheet cannot run them. Import previews rows and flags likely duplicates.' },
    ],
    results: [
      '83 tests on the forecast, the sentence reader, ownership, double taps on a bill, passkeys and imports',
      'The falling notes are drawn on a canvas with no library, and there is no front-end framework or build step',
      'Try the demo gives a private sample account with no sign-up',
    ],
    next: ['Bank statement formats beyond CSV', 'A forecast that knows salary weeks and holidays'],
    wrong: [
      'The forecast assumes you keep spending like your last 30 days. It is an estimate, not a promise, and the app says so.',
      'Hiding amounts can look like a security feature. It only blurs them on screen.',
      'It is not connected to a bank. If you forget to record something, the date is wrong.',
    ],
  },
};
