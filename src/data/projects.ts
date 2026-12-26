export interface Project {
  note?: string;
  slug: string; title: string; kind: string; year: string; img: string; real: boolean;
  live: string; liveLabel: string; case?: string;
  /** Leave out when the repository is private. */
  repo?: string; stack: string[]; summary: string; hard: string;
}
// Real project data, taken from the live site afolabi-peter.vercel.app.
export const projects: Project[] = [
  {
    "slug": "kingimaster",
    "note": "In development for an online event on 29 to 31 January 2027. The code is in a private repository.",
    "title": "KingiMaster Live",
    "kind": "Live events · Ticketing and voting",
    "year": "Dec 2026 – now",
    "img": "/img/kingimaster.jpg",
    "real": true,
    "live": "https://kingimaster-live.vercel.app",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "SQLite",
      "Paystack",
      "Stripe"
    ],
    "summary": "A platform for an online rap battle event: event passes, live fan voting, auditions, artist pages, and an admin control room that runs the show from the first round to the winner.",
    "hard": "Each account gets one vote per battle, the server closes voting when time runs out, and the split stays secret until the result is announced. A payment message can arrive twice without opening a second pass, and pot splits are exact to the last kobo. 133 automated tests cover voting, tickets, refunds and payouts.",
    "liveLabel": "Live site",
    "case": ""
  },
  {
    "slug": "oja-ledger",
    "title": "Oja Ledger",
    "kind": "Fintech · Own product",
    "year": "2026",
    "img": "/img/oja.jpg",
    "real": true,
    "live": "https://oja-ledger.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/oja-ledger",
    "stack": [
      "TypeScript",
      "React",
      "IndexedDB",
      "PWA",
      "fast-check"
    ],
    "summary": "Offline double-entry bookkeeping for Nigerian traders. Record a sale in two taps with no network, then get profit, VAT returns and the small-company tax check under the Nigeria Tax Act 2025.",
    "hard": "Every entry is sealed with a SHA-256 hash of the one before it, so editing any past naira is detectable. Money is whole kobo, never floats, and four ledger invariants are checked against 200 generated trading histories each on every push.",
    "liveLabel": "Live demo",
    "case": "https://github.com/peterafolabi-dev/oja-ledger/blob/main/docs/CASE_STUDY.md"
  },
  {
    "slug": "studyflow",
    "note": "Free-tier hosting: the first load after a quiet spell can take up to a minute.",
    "title": "StudyFlow",
    "kind": "EdTech · For FUT Minna students",
    "year": "2026",
    "img": "/img/studyflow.jpg",
    "real": true,
    "live": "https://studyflow-xt1x.onrender.com",
    "repo": "https://github.com/peterafolabi-dev/studyflow",
    "stack": [
      "Django",
      "Python",
      "Tailwind",
      "KaTeX",
      "Groq"
    ],
    "summary": "A study platform used by 438 students at FUT Minna: an AI coach that knows each student's courses and deadlines, CGPA and attendance trackers, spaced-repetition flashcards, CBT practice and study groups.",
    "hard": "Uploads are judged by their bytes, not their names: a renamed .exe is rejected by its magic bytes. AI output is sanitised before it touches the page, and AI features are rate-limited per user. 550+ tests run in CI.",
    "liveLabel": "Live site",
    "case": ""
  },
  {
    "slug": "travel-stays",
    "note": "Payments run in Paystack test mode: no real money moves.",
    "title": "Travel & Stays",
    "kind": "Marketplace · MALhub internship",
    "year": "Aug – Oct 2026",
    "img": "/img/travel.jpg",
    "real": true,
    "live": "https://travel-stays.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/travel-stays",
    "stack": [
      "React",
      "Supabase",
      "PostgreSQL",
      "Row-level security",
      "Paystack"
    ],
    "summary": "A two-sided marketplace for verified stays and local tours across Nigeria, with guests, hosts and tour guides, Paystack payments in naira, and an admin dashboard.",
    "hard": "Two guests can't book the same dates, even in the same second: a Postgres exclusion constraint makes the double booking impossible, and CI proves it with a race of 8 sessions. A booking is only marked paid after the server confirms the exact amount and currency with Paystack (test mode), covered by 11 unit tests.",
    "liveLabel": "Live site",
    "case": "https://github.com/peterafolabi-dev/travel-stays/blob/master/docs/CASE_STUDY.md"
  },
  {
    "slug": "up-nepa",
    "title": "UP NEPA",
    "kind": "3D game · One night in Lagos",
    "year": "2026",
    "img": "/img/up-nepa.jpg",
    "real": true,
    "live": "https://up-nepa-ebon.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/up-nepa",
    "stack": [
      "three.js",
      "JavaScript",
      "Web Audio"
    ],
    "summary": "NEPA has taken the light and you own the only generator on the street. Pull the rope to start it, wire the clinic, the barber and the viewing centre, watch the load, and survive till morning. When NEPA returns, the whole street jumps and shouts.",
    "hard": "The night is a small simulation of watts, litres, money and patience, tested on 60 full nights so that a careful player always survives and a lazy one is chased out. Every house, person and sound is made in code, with no model or audio files.",
    "liveLabel": "Play it",
    "case": ""
  },
  {
    "slug": "redcart",
    "title": "RedCart",
    "kind": "Online shop where you bargain",
    "year": "Dec 2025 – now",
    "img": "/img/redcart.jpg",
    "real": true,
    "live": "https://redcart-ten.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/Retail-Logistics-Core",
    "stack": ["Django", "PostgreSQL", "three.js", "Next.js", "TypeScript", "Groq LLM"],
    "summary": "Do not pay that price. RedCart is a Nigerian online shop where a 3D market seller, Madam Risi, has a secret lowest price and you talk her down. Say “How much last?”, sweet-talk her, or walk away and see if she calls you back. The price you agree is the price at checkout.",
    "hard": "Her lowest price never reaches the browser until the deal is done, and 1,500 random buyers in the tests could not get below it. The agreed price lives on the server, lasts 24 hours and is checked again before Paystack (test mode) can complete an order. There is also an AI shop assistant that may only answer from the database and real policy documents. 128 tests run in CI.",
    "liveLabel": "Live site",
    "case": "https://github.com/peterafolabi-dev/Retail-Logistics-Core/blob/main/docs/CASE_STUDY.md"
  },
  {
    "slug": "logitrack",
    "note": "Press Open the sample depot. No account needed.",
    "title": "LogiTrack",
    "kind": "Delivery tracking on a 3D map",
    "year": "2026",
    "img": "/img/logitrack.jpg",
    "real": true,
    "live": "https://logitrack-demo-kappa.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/LogiTrack",
    "stack": ["Django", "three.js", "JavaScript"],
    "summary": "Flood any road in Nigeria and watch every truck find another way. LogiTrack runs on a 3D map of the country's real main roads: report a blocked road once and each driver turns back, goes round or waits, whichever arrives first. The front page is a game. Try to stop the yellow truck.",
    "hard": "I wrote the route-finding with no map library. It plans by arrival time, because drivers sleep from 8pm to 5am and sometimes waiting for a road to open is faster than going round. Trucks reroute from the middle of a road without jumping. The same brain runs in Python and in the browser, and a test compares them on 60 random trips with floods.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "spendwise",
    "title": "SpendWise",
    "kind": "Personal finance · Naira",
    "year": "2026",
    "img": "/img/spendwise.jpg",
    "real": true,
    "live": "https://spendwise-topaz-nine.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/spendwise",
    "stack": [
      "Django",
      "Canvas",
      "JavaScript",
      "WebAuthn passkeys"
    ],
    "summary": "When will sapa catch you? SpendWise reads your records and names the exact day your money runs out. Type \"2k shawarma, 500 okada yesterday\" and it becomes two records. Type a price and it shows how many days closer broke comes. No sign-up needed: press Try the demo.",
    "hard": "The forecast walks forward one day at a time through your usual spending and every scheduled bill, without counting any bill twice, even when a month is short. The sentence reader and the pattern finder are plain rules, not AI, so every number can be explained. 83 automated tests cover the forecast, the reader, record ownership and passkeys.",
    "liveLabel": "Live site",
    "case": ""
  },
  {
    "slug": "halo",
    "title": "HALO",
    "kind": "3D storefront · Concept",
    "year": "2026",
    "img": "/img/halo.jpg",
    "real": true,
    "live": "https://halo-store-one.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/halo",
    "stack": [
      "Three.js",
      "GSAP",
      "Vite",
      "JavaScript"
    ],
    "summary": "A concept audio store with 210 products you can spin, explode and recolour in 3D, with bundles, collections and a find-your-fit flow.",
    "hard": "Real-time 3D product views in the browser with Three.js and GSAP, with no model downloads blocking the page.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "orbis",
    "title": "ORBIS",
    "kind": "Interactive 3D atlas · Concept",
    "year": "2026",
    "img": "/img/orbis.jpg",
    "real": true,
    "live": "https://orbis-atlas-six.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/orbis",
    "stack": [
      "Three.js",
      "GSAP",
      "Vite",
      "JavaScript"
    ],
    "summary": "An interactive 3D Earth to explore seasons, winds, layers, an atlas of countries and a quiz, all drawn live in the browser.",
    "hard": "A procedural planet rendered in real time with Three.js, with atmosphere, clouds and a moon, and no image textures.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "sonara",
    "title": "SONARA",
    "kind": "Music studio · Concept",
    "year": "2026",
    "img": "/img/sonara.jpg",
    "real": true,
    "live": "https://sonara-studio-two.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/sonara",
    "stack": [
      "Web Audio API",
      "Three.js",
      "GSAP",
      "Vite"
    ],
    "summary": "A music studio made of code: 39 rhythms synthesised live in your browser, with a pad sequencer, arranger and recorder. No samples, no downloads.",
    "hard": "Every drum, bass note and melody is synthesised with the Web Audio API, so there are no audio files to load.",
    "liveLabel": "Live demo",
    "case": ""
  }
];
