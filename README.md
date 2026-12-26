# Afolabi Peter: portfolio

Live: **https://afolabipeter-dev.vercel.app**

My portfolio as a Full-Stack Developer: seven full-stack apps, most with a case study covering the problem, my decisions and what I got wrong, plus three interactive concepts. No invented clients or metrics.

## What's on it

- A scroll-scrubbed hero: video frames drawn to a canvas as you scroll. Only the first frame loads up front; 23 more load on the first scroll, and slow connections or reduced motion keep the still.
- Case studies for Oja Ledger, Travel & Stays, RedCart, StudyFlow, LogiTrack and SpendWise.
- "Ask about Peter", a chat that answers only questions about me, backed by a Vercel serverless function calling Groq (`api/chat.js`). Without a key it falls back to scripted answers.
- A tamper demo on the home page: edit a past sale and watch the hash chain break.

## Stack

Astro 7 (static pages) · React 19 islands · Tailwind CSS 4 · TypeScript · Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run check    # after a build: internal links, assets, chat facts
npm run facts    # after editing src/data: refresh what the chat knows
```

Chat in production needs one environment variable, `GROQ_API_KEY`, set in the Vercel project.

## Where things live

| Path | What |
|---|---|
| `src/data/projects.ts`, `cases.ts` | Project cards and case-study content |
| `src/components/SeqBackground.tsx` | Scroll-scrubbed hero canvas |
| `api/chat.js`, `api/_facts.json` | Chat endpoint and the facts it may use |
| `scripts/gen-facts.mjs` | Regenerates `_facts.json` from the data files |
| `scripts/check-dist.mjs` | The checks CI runs on every push |

## Contact

afolabiprosper329@gmail.com · [LinkedIn](https://www.linkedin.com/in/afolabipeter-dev) · [GitHub](https://github.com/peterafolabi-dev)
