import { readdir, stat, readFile } from 'node:fs/promises';
import { resolve, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/data/projects.ts';

const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const site = 'https://portfolio-one-kappa-p2gg1ejjj4.vercel.app';

async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => entry.isDirectory()
    ? filesIn(join(directory, entry.name))
    : Promise.resolve([join(directory, entry.name)])));
  return nested.flat();
}

function localFile(pathname) {
  let path = decodeURIComponent(pathname);
  if (path.endsWith('/')) path += 'index.html';
  const candidate = resolve(root, `.${path}`);
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) throw new Error(`Path escapes build output: ${pathname}`);
  return candidate;
}

const expectedRoutes = ['/', '/work/', ...projects.map((project) => `/work/${project.slug}/`)];
const problems = [];
for (const route of expectedRoutes) {
  try { await stat(localFile(route)); }
  catch { problems.push(`Missing built route ${route}`); }
}

for (const filename of await filesIn(root)) {
  if (!filename.endsWith('.html')) continue;
  const html = await readFile(filename, 'utf8');
  const relative = filename.slice(root.length + 1).split(sep).join('/');
  const route = relative === 'index.html' ? '/' : `/${relative.replace(/index\.html$/, '')}`;
  const canonicals = [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["'][^>]*>/gi)];
  if (canonicals.length !== 1) problems.push(`${route} has ${canonicals.length} canonical links`);
  else if (canonicals[0][1] !== `${site}${route}`) problems.push(`${route} has an unexpected canonical URL: ${canonicals[0][1]}`);

  for (const match of html.matchAll(/\b(?:href|src|poster)=["'](\/[^"']*)["']/gi)) {
    const target = new URL(match[1], site);
    if (target.pathname === '/api/chat') continue; // Vercel serverless route, emitted separately from static pages.
    try { await stat(localFile(target.pathname)); }
    catch { problems.push(`${route} references missing local file ${target.pathname}`); }
  }
}

if (problems.length) {
  console.error(`Built-site link check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Built-site check passed: ${expectedRoutes.length} routes, one canonical per page, and local links resolved.`);
