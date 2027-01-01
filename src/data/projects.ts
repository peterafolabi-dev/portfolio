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
    "slug": "last-mic",
    "note": "Concept event. The artists and tickets are made up. The code is in a private repository.",
    "title": "Last Mic",
    "kind": "Live events, concept",
    "year": "Dec 2026 – now",
    "img": "/img/last-mic.jpg",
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
    "summary": "A site for an online rap battle. Fans buy a pass and vote live, artists audition and get their own page, and the organizer runs every round from one control room.",
    "hard": "Each account gets one vote per battle, the server closes voting when time runs out, and the split stays secret until the result is announced. A payment message can arrive twice without opening a second pass, and pot splits are exact to the last kobo. 133 automated tests cover voting, tickets, refunds and payouts.",
    "liveLabel": "Live site",
    "case": ""
  },
  {
    "slug": "oja-ledger",
    "title": "Oja Ledger",
    "kind": "Money app, my own product",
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
    "summary": "A sales book for Nigerian market traders that needs no internet. Record a sale in two taps, then see your profit, your VAT and whether the small-company tax rate in the Nigeria Tax Act 2025 fits you.",
    "hard": "Every record is sealed with a code made from the one before it (a SHA-256 hash), so changing one old naira shows. Money is kept in whole kobo, and four rules are each checked on 200 pretend sales books every time the code changes.",
    "liveLabel": "Live demo",
    "case": "https://github.com/peterafolabi-dev/oja-ledger/blob/main/docs/CASE_STUDY.md"
  },
  {
    "slug": "studyflow",
    "note": "It is on free hosting, so the first page can take up to a minute to open.",
    "title": "StudyFlow",
    "kind": "Study app for FUT Minna students",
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
    "summary": "A free study app that 438 students at FUT Minna have signed up for. It has a study planner, an AI coach that knows each student's courses and deadlines, CGPA and attendance records, flashcards, practice tests and study groups.",
    "hard": "Files are checked by what is inside them, not by their name, so a program renamed as a PDF is refused. AI answers are cleaned before they reach the page, and each student has a fair limit. 550+ tests run on every change.",
    "liveLabel": "Live site",
    "case": ""
  },
  {
    "slug": "travel-stays",
    "note": "Payments are in Paystack test mode, so no real money moves.",
    "title": "Travel & Stays",
    "kind": "Booking marketplace, MALhub internship",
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
    "summary": "A place to book checked apartments and local tours across Nigeria. It has pages for guests, hosts, tour guides and the admin, with Paystack payments in naira.",
    "hard": "Two guests can't book the same dates, even in the same second. The PostgreSQL database itself refuses the second one, and a test proves it by sending 8 bookings at once: only one gets in. A booking counts as paid only after the server confirms the exact amount and currency with Paystack (test mode).",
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
    "summary": "An online shop where you bargain with the seller, the way you do in the market. The price you agree is the price you pay. It has a Django site and a Next.js shop front using the same products.",
    "hard": "Her lowest price never reaches the browser until the deal is done, and 1,500 random buyers in the tests could not get below it. The agreed price lives on the server, lasts 24 hours and is checked again before Paystack (test mode) can complete an order. There is also an AI shop assistant that may only answer from the database and real policy documents. 135 tests run on every change.",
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
    "summary": "Follow delivery trucks on a 3D map of Nigeria's main roads. Report a blocked road once, and every truck turns back, goes around or waits, whichever gets there first.",
    "hard": "I wrote the route-finding with no map library. It plans by arrival time, because drivers sleep from 8pm to 5am and sometimes waiting for a road to open is faster than going around. Trucks reroute from the middle of a road without jumping. The same route-finder runs in Python and in the browser, and a test compares them on 60 random trips with floods.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "spendwise",
    "title": "SpendWise",
    "kind": "Personal money app",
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
    "summary": "A budgeting app that forecasts the date a user's money will run out. It turns a typed sentence into records and shows how a purchase would change the date. No sign-up needed for the demo.",
    "hard": "The forecast walks forward one day at a time through your usual spending and every scheduled bill, without counting any bill twice, even when a month is short. The sentence reader and the pattern finder are plain rules, not AI, so every number can be explained. 83 automated tests cover the forecast, the reader, record ownership and passkeys.",
    "liveLabel": "Live site",
    "case": ""
  },
  {
    "slug": "weathernow",
    "title": "WeatherNow",
    "kind": "Weather app, SkillMe internship",
    "year": "Dec 2026 – now",
    "img": "/img/weathernow.jpg",
    "real": true,
    "live": "https://weather-row.vercel.app",
    "liveLabel": "Live site",
    "repo": "https://github.com/peterafolabi-dev/Weather-row",
    "note": "In progress: built week by week during the SkillMe internship.",
    "stack": [
      "JavaScript",
      "HTML",
      "CSS",
      "Open-Meteo API"
    ],
    "summary": "A weather dashboard with live city search, the next 24 hours and a 7-day forecast. It scores each hour and suggests the best time to walk, run, dry laundry or have a picnic.",
    "hard": "The weather service does not always answer. The app shows a loading state, explains the problem in plain words when a request fails, and never leaves the user with a blank page."
  },
  {
    "slug": "groundtruth",
    "title": "GroundTruth",
    "kind": "Civic data, prototype",
    "year": "2026",
    "img": "/img/groundtruth.jpg",
    "real": true,
    "live": "https://groundtruth-demo-three.vercel.app",
    "liveLabel": "Interactive demo",
    "note": "Prototype. The map uses fictional places and projects.",
    "stack": [
      "JavaScript",
      "3D map"
    ],
    "summary": "It reads a government budget line and tells you if the project is described clearly enough for someone to go and check it. A map then shows which projects to visit first.",
    "hard": "Budget lines are often vague. The first rules agreed with manual review on 46 of 58 real lines, and two fixes raised that to 56 of 58. That second score is on the same lines, so it still needs a fresh test."
  },
  {
    "slug": "halo",
    "title": "HALO",
    "kind": "Headphone shop you can hear, concept",
    "year": "2026",
    "img": "/img/halo.jpg",
    "real": true,
    "live": "https://halo-store-one.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/halo",
    "stack": ["Three.js", "Web Audio API", "GSAP", "Vite"],
    "summary": "A 3D headphone store with 210 products to turn, take apart and recolor, and a sound demo of noise cancelling in busy places.",
    "hard": "Every noise is made live with the Web Audio API, with no recordings. Each model cuts the noise by a different amount, and I measured the difference: the bare street plays about 25 dB louder than it does through the HALO One. The products and their noise figures are a concept.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "orbis",
    "title": "ORBIS",
    "kind": "World atlas, concept",
    "year": "2026",
    "img": "/img/orbis.jpg",
    "real": true,
    "live": "https://orbis-atlas-six.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/orbis",
    "stack": ["Canvas", "d3-geo", "Natural Earth data", "Vite"],
    "summary": "An interactive world atlas. Compare the true size of countries, draw the shortest flight between two cities and see where it is night right now.",
    "hard": "Dragging a country moves it across the sphere, not the page, so it keeps its true area wherever you drop it. The borders are real Natural Earth data drawn on a plain canvas at 60 frames a second, with no 3D library.",
    "liveLabel": "Live demo",
    "case": ""
  },
  {
    "slug": "sonara",
    "title": "SONARA",
    "kind": "Music from your name, concept",
    "year": "2026",
    "img": "/img/sonara.jpg",
    "real": true,
    "live": "https://sonara-studio-two.vercel.app",
    "repo": "https://github.com/peterafolabi-dev/peterafolabi-dev/tree/main/sonara",
    "stack": ["Web Audio API", "JavaScript", "Vite"],
    "summary": "A browser music studio that turns the tone marks of a Yoruba name into a drum line, with 39 rhythms to arrange and record.",
    "hard": "It splits a name into syllables, reads the tone marks and bends a computer-made drum to each pitch. Without tone marks it says the tune is a guess and lets you correct it. No samples and no audio files.",
    "liveLabel": "Live demo",
    "case": ""
  }
];
