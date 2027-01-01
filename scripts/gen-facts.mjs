// Builds api/_facts.json (what the AI chat may talk about) from the same data the site renders.
// Run after editing src/data: node scripts/gen-facts.mjs   (needs Node 22+ for TypeScript stripping)
import { writeFileSync } from 'node:fs';
const { projects } = await import('../src/data/projects.ts');
const { cases } = await import('../src/data/cases.ts');
const facts = {
  person: 'Afolabi Peter, Full-Stack Developer in Nigeria (Lagos time, WAT). B.Eng. at the Federal University of Technology, Minna, class of 2028, CGPA 3.79/5.00. Front-End Development certificate from MALhub (Oct 2026) and AI Data Harness Solution Developer certificate from Zetaris x SpaceXSI (Nov 2026). Open to remote roles and internships.',
  contact: { email: 'afolabiprosper329@gmail.com', linkedin: 'https://www.linkedin.com/in/afolabipeter-dev', github: 'https://github.com/peterafolabi-dev' },
  experience: [
    'Full-Stack Developer, freelance (Dec 2025 – now, remote): designs, builds, tests and deploys full-stack web apps. Built StudyFlow solo in three weeks; its dashboard recorded 438 total users, 376 active in 30 days and 27% week-one retention (117 of 430) for 18 November to 17 December 2026.',
    'Software Engineering Intern at MALhub, Ilorin (Aug – Oct 2026, on-site industrial training): co-built Travel & Stays with a partner, owning the React front end and Supabase back end; double bookings made impossible by a PostgreSQL exclusion constraint; Paystack payments verified server-side with 11 unit tests in CI.',
    'Customer Support & Sales Assistant at Tools by FK (Jul 2026 – now, remote, part-time): advises students and professionals on AI and digital tools, manages orders, subscription activations and account access.',
  ],
  smallBusinessSites: 'Peter also designed and built 44 small business sites and tools (his own brand ideas, such as Keep This party gifts, Safe Eye CCTV planner, Good Seat office chairs and Half Plot house plans). None of them is open for sales yet. All are listed at https://afolabipeter-dev.vercel.app/workshop/',
  stack: 'Languages: TypeScript, JavaScript, Python. Frontend: React, Next.js, Tailwind CSS. Backend and data: Django, Supabase, PostgreSQL.',
  projects: projects.map((p) => ({
    name: p.title, kind: p.kind, year: p.year, summary: p.summary, hardestPart: p.hard, note: p.note ?? null, stack: p.stack,
    live: p.live, code: p.repo ?? 'private repository', page: `/work/${p.slug}/`,
    caseStudy: cases[p.slug] ? { problem: cases[p.slug].problem, decisions: cases[p.slug].decisions, results: cases[p.slug].results, whatIGotWrong: cases[p.slug].wrong, next: cases[p.slug].next } : null,
  })),
};
writeFileSync(new URL('../api/_facts.json', import.meta.url), JSON.stringify(facts));
console.log('facts bytes:', JSON.stringify(facts).length);
