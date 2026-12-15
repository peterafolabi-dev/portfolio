# Afolabi Peter: portfolio

Live: **https://portfolio-one-kappa-p2gg1ejjj4.vercel.app**

Portfolio for Afolabi Peter, a full-stack web developer and Computer Engineering student. It presents six implemented projects and three interactive concept demos. Six projects have detailed case studies; the concept pages describe experiments rather than production work.

## What's on it

- A scroll-scrubbed hero with 190 image frames, progressive loading, smaller image sets for mobile and slower connections, and reduced-motion support.
- Case studies for Oja Ledger, Travel & Stays, RedCart, StudyFlow, LogiTrack and SpendWise.
- “Ask about Peter,” a portfolio-only Q&A with scripted answers when its server-side AI service is unavailable.
- A Lagos clock, count-up numbers, section navigation and scroll progress indicator.

## Stack

Astro 7 · React 19 islands · Tailwind CSS 4 · TypeScript · Vercel.

## Run and check

```bash
npm ci
npm run dev       # http://localhost:4321
npm run check     # TypeScript
npm test          # unit and component tests, plus generated-facts consistency
npm run build     # facts check, production build and built-page link checks
npm run preview
```

If project/profile facts change, update `src/data/projects.ts`, `src/data/cases.ts` or `src/data/profile.ts`, then run `npm run facts:generate`. The build and tests fail if `api/_facts.json` is stale.

## Chat configuration

The scripted chatbot works without server configuration. AI answers require these server-only environment variables in Vercel:

- `GROQ_API_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

The endpoint uses a fixed Groq model and an atomic Upstash limiter (12 requests per IP per 10-minute window and 200 requests per UTC day). It fails closed if the required AI or Redis configuration is unavailable. Never expose these values in client code.

## Where things live

| Path | What |
|---|---|
| `src/data/projects.ts`, `cases.ts`, `profile.ts` | Portfolio facts and case-study content |
| `src/components/SeqBackground.tsx` | Scroll-scrubbed hero canvas and frame loading |
| `api/chat.js`, `api/_facts.json` | Chat endpoint and its generated facts |
| `scripts/gen-facts.mjs` | Regenerates chatbot facts from source data |
| `tests/` | Chat, navigation, frame-selection, project-data and hash-chain tests |

## Contact

afolabiprosper329@gmail.com · [LinkedIn](https://www.linkedin.com/in/afolabipeter-dev) · [GitHub](https://github.com/peterafolabi-dev)
