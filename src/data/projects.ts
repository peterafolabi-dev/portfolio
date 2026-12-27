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
    "summary": "An exercise book for Nigerian traders that works with no network. Record a sale in two taps, then get profit, VAT returns and the small-company tax check under the Nigeria Tax Act 2025. On the first page you can try to cheat it with Tipp-Ex.",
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
    "summary": "Sleep before the exam. A study platform 438 students at FUT Minna have signed up for: it shares topics out over the nights left, with an AI coach that knows each student's courses and deadlines, CGPA and attendance trackers, spaced-repetition flashcards, CBT practice and study groups.",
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
    "summary": "One night has one key. A two-sided marketplace for verified stays and local tours across Nigeria, with guests, hosts and tour guides, Paystack payments in naira, and an admin dashboard. The front page is a key board you can take keys from.",
    "hard": "Two guests can't book the same dates, even in the same second: a Postgres exclusion constraint makes the double booking impossible, and CI proves it with a race of 8 sessions. A booking is only marked paid after the server confirms the exact amount and currency with Paystack (test mode), covered by 11 unit tests.",
    "liveLabel": "Live site",
    "case": "https://github.com/peterafolabi-dev/travel-stays/blob/master/docs/CASE_STUDY.md"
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
    "hard": "Her lowest price never reaches the browser until the deal is done, and 1,500 random buyers in the tests could not get below it. The agreed price lives on the server, lasts 24 hours and is checked again before Paystack (test mode) can complete an order. There is also an AI shop assistant that may only answer from the database and real policy documents. 135 tests run in CI.",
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
    "kind": "Headphone shop you can hear · Concept",
    "year": "2026",
    "img": "/img/halo.jpg",
    "real": true,
    "live": "https://halo-store-one.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/halo",
    "stack": ["Three.js", "Web Audio API", "GSAP", "Vite"],
    "summary": "Lagos is loud. A headphone shop where you stand in a motor park, a generator street, the rain or a market, put the headphones on and hear the noise drop. 210 products to spin, take apart and recolour in 3D.",
    "hard": "Every noise is made live with the Web Audio API, with no recordings. Each model cuts the noise by a different amount, and I measured the difference: the bare street plays about 25 dB louder than it does through the HALO One. The products and their noise figures are a concept.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "orbis",
    "title": "ORBIS",
    "kind": "World atlas · Concept",
    "year": "2026",
    "img": "/img/orbis.jpg",
    "real": true,
    "live": "https://orbis-atlas-six.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/orbis",
    "stack": ["Canvas", "d3-geo", "Natural Earth data", "Vite"],
    "summary": "Your wall map lied to you. Drag Greenland down to the equator and watch it shrink to its true size. Then dig straight through the Earth from your town, draw the real shortest flight between two cities, and see where it is night right now.",
    "hard": "Dragging a country moves it across the sphere, not the page, so it keeps its true area wherever you drop it. The borders are real Natural Earth data drawn on a plain canvas at 60 frames a second, with no 3D library.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "sonara",
    "title": "SONARA",
    "kind": "Music from your name · Concept",
    "year": "2026",
    "img": "/img/sonara.jpg",
    "real": true,
    "live": "https://sonara-studio-two.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/sonara",
    "stack": ["Web Audio API", "JavaScript", "Vite"],
    "summary": "Your name is already a song. Yoruba speaks in three notes and the talking drum copies them, so Sonara turns the tone marks in your name into a drum line, plays it over a beat, and prints it as an adire cloth you can keep. There is also a studio with 39 rhythms.",
    "hard": "It splits a name into syllables, reads the tone marks and bends a synthesised drum to each pitch. Without tone marks it says the tune is a guess and lets you correct it. No samples and no audio files.",
    "liveLabel": "Live demo",
    "case": ""
  }
];
