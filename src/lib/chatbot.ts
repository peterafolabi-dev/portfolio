import { projects } from '../data/projects';
import { cases } from '../data/cases';
import { profile } from '../data/profile';

export interface ChatLink { label: string; href: string }
export interface BotReply { text: string; links?: ChatLink[] }
export interface ChatTurn { role: 'user' | 'assistant'; content: string }

/** Keep a bounded, user-first history compatible with the server's strict schema. */
export function boundedChatHistory(turns: readonly ChatTurn[], limit = 6): ChatTurn[] {
  const recent = turns.slice(-limit);
  if (recent[0]?.role === 'assistant') recent.shift();
  return recent;
}

const has = (question: string, words: string[]) => words.some((word) => question.includes(word));
const contactWords = ['hire', 'contact', 'email', 'reach', 'talk', 'interview', 'job', 'role', 'available', 'open to'];
const conceptCount = projects.filter((project) => project.status === 'concept').length;
const implementedCount = projects.length - conceptCount;

export function answerQuestion(raw: string): BotReply {
  const question = raw.toLowerCase();
  const normalize = (value: string) => value.toLowerCase().replaceAll('&', ' ').replace(/\band\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const normalized = normalize(question);
  const project = projects.find((item) => normalized.includes(normalize(item.title)) || normalized.includes(item.slug.replaceAll('-', ' ')) || (item.slug === 'redcart' && normalized.includes('red cart')));
  const wantsContact = has(question, contactWords);
  const wantsWeakness = has(question, ['wrong', 'mistake', 'weak', 'limit', 'honest', 'gap', 'improve']);

  if (wantsContact) {
    const links: ChatLink[] = [
      { label: `Email ${profile.email}`, href: `mailto:${profile.email}?subject=${encodeURIComponent('Role or interview: Afolabi Peter')}` },
      { label: 'LinkedIn', href: profile.linkedin },
      { label: 'CV (PDF)', href: '/Afolabi-Peter-CV.pdf' },
    ];
    if (project) links.unshift({ label: `${project.title} project page`, href: `/work/${project.slug}/` });
    return {
      text: project
        ? `${profile.name} is ${profile.availability.toLowerCase()}. ${project.title} is ${project.kind.toLowerCase()}: ${project.summary}`
        : `${profile.name} is ${profile.availability.toLowerCase()}. Email is the fastest way to reach him.`,
      links,
    };
  }

  if (wantsWeakness) {
    const notes = project ? cases[project.slug]?.wrong : undefined;
    return {
      text: notes?.length
        ? `${project!.title}: ${notes.join(' ')}`
        : 'The project pages include honest limitations and lessons learned. Ask about a specific project, or open its page to read the full notes.',
      links: project ? [{ label: `${project.title} project page`, href: `/work/${project.slug}/` }] : [{ label: 'All projects', href: '/work/' }],
    };
  }

  if (project) {
    const links = [{ label: 'Project page', href: `/work/${project.slug}/` }, { label: project.liveLabel, href: project.live }, { label: 'Code on GitHub', href: project.repo }];
    return { text: `${project.title} (${project.kind}, ${project.year}). ${project.summary} The technical focus: ${project.hard}${project.note ? ` Note: ${project.note}` : ''}`, links };
  }

  if (has(question, ['cv', 'resume', 'résumé']))
    return { text: 'The CV is available as a PDF. The site and project pages contain the current project details.', links: [{ label: 'Download CV', href: '/Afolabi-Peter-CV.pdf' }] };
  if (has(question, ['project', 'built', 'build', 'work', 'portfolio', 'made'])) {
    const implemented = projects.filter((item) => item.status === 'implemented').map((item) => item.title);
    const concepts = projects.filter((item) => item.status === 'concept').map((item) => item.title);
    return {
      text: `${projects.length} projects: ${implementedCount} implemented projects (${implemented.join(', ')}) and ${conceptCount} interactive concept demos (${concepts.join(', ')}).`,
      links: [{ label: 'See all projects', href: '/work/' }],
    };
  }
  if (has(question, ['test', 'ci', 'quality', 'property']))
    return { text: 'Oja Ledger runs four ledger invariants against 200 generated ledgers on every push (29 tests). Travel & Stays has 11 payment-decision tests plus database checks in CI. RedCart has 98 Django tests, including payment verification.', links: [{ label: 'Oja Ledger case study', href: '/work/oja-ledger/' }] };
  if (has(question, ['paystack', 'payment', 'pay']))
    return { text: 'Travel & Stays and RedCart verify Paystack payments on the server. Payments run in test mode, so no real money moves.', links: [{ label: 'Travel & Stays', href: '/work/travel-stays/' }, { label: 'RedCart', href: '/work/redcart/' }] };
  if (has(question, ['stack', 'skill', 'tech', 'language', 'framework', 'tool', 'react', 'django', 'typescript', 'python']))
    return { text: `${profile.name}’s primary technologies include ${profile.primaryTechnologies.join(', ')}. His projects also use ${profile.additionalTechnologies.join(', ')}. This site is built with Astro, React and Tailwind CSS.` };
  if (has(question, ['experience', 'intern', 'malhub', 'tools by fk', 'company', 'employ']))
    return { text: profile.experience.join(' '), links: [{ label: 'Experience', href: '/#experience' }] };
  if (has(question, ['school', 'study', 'university', 'education', 'cgpa', 'grade', 'degree', 'minna', 'futminna']))
    return { text: `${profile.education} ${profile.certificate}` };
  if (has(question, ['where', 'location', 'nigeria', 'live', 'based', 'time zone', 'timezone']))
    return { text: `${profile.name} is based in ${profile.location} and is ${profile.availability.toLowerCase()}.` };
  if (has(question, ['github', 'code', 'repo', 'source']))
    return { text: 'Project source code is linked from each project page.', links: [{ label: 'All projects', href: '/work/' }, { label: 'GitHub profile', href: profile.github }] };
  if (has(question, ['who', 'about', 'peter', 'yourself', 'introduce']))
    return { text: `${profile.name} is a Computer Engineering student at FUT Minna and a ${profile.role.toLowerCase()} in Nigeria. He builds practical web applications and solves real problems.`, links: [{ label: 'About', href: '/#about' }] };
  if (has(question, ['hi', 'hello', 'hey', 'help', 'what can']))
    return { text: 'Hi! Ask about Peter’s projects, tests, experience, skills, education, or how to contact him.' };
  return { text: 'I can answer questions about Peter’s projects, tests, experience, skills, education, and availability. Try asking about a project by name, or email Peter.', links: [{ label: `Email ${profile.email}`, href: `mailto:${profile.email}` }] };
}

const internalPaths = new Set(['/', '/work/', '/#about', '/#experience', '/#contact', '/Afolabi-Peter-CV.pdf', ...projects.map((project) => `/work/${project.slug}/`)]);
const approvedHosts = new Set([
  ...projects.flatMap((project) => [project.live, project.repo]),
  profile.linkedin,
  profile.github,
].map((value) => new URL(value).host));

/** Return only site-owned or known project URLs; model output remains text and is never parsed as HTML. */
export function safeChatHref(raw: string): string | null {
  if (raw.startsWith('/') && !raw.startsWith('//')) {
    const parsed = new URL(raw, 'https://portfolio.invalid');
    return parsed.origin === 'https://portfolio.invalid' && internalPaths.has(`${parsed.pathname}${parsed.hash}`) ? raw : null;
  }
  if (raw.startsWith('mailto:')) {
    try {
      const parsed = new URL(raw);
      return parsed.protocol === 'mailto:' && parsed.pathname.toLowerCase() === profile.email.toLowerCase() ? raw : null;
    } catch { return null; }
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !approvedHosts.has(parsed.host)) return null;
    if (parsed.hostname === 'github.com' && !parsed.pathname.startsWith('/peterafolabi-dev/')) return null;
    if (parsed.hostname === new URL(profile.linkedin).hostname && parsed.pathname !== new URL(profile.linkedin).pathname) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

const URL_TOKEN = /https:\/\/[^\s<>"']+|\/(?:work\/[a-z0-9-]+\/?|work\/?|Afolabi-Peter-CV\.pdf|#(?:about|experience|contact))|mailto:[^\s<>"']+/gi;
const trailingPunctuation = /[.,;:!?)}\]]+$/;

export function splitSafeLinks(text: string): Array<{ text: string; href?: string }> {
  const parts: Array<{ text: string; href?: string }> = [];
  let last = 0;
  for (const match of text.matchAll(URL_TOKEN)) {
    const raw = match[0];
    const index = match.index ?? 0;
    const punctuation = raw.match(trailingPunctuation)?.[0] ?? '';
    const candidate = punctuation ? raw.slice(0, -punctuation.length) : raw;
    const href = safeChatHref(candidate);
    if (!href) continue;
    if (index > last) parts.push({ text: text.slice(last, index) });
    parts.push({ text: candidate, href });
    last = index + candidate.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts.length ? parts : [{ text }];
}
