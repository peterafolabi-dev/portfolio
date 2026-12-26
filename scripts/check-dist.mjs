// Checks the built site: every internal link and asset exists, and the chat's facts match src/data.
// Run after a build: npm run check
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const errors = [];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk('dist').filter((f) => f.endsWith('.html'));

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src|poster)="(\/[^"]*|#[^"]*)"/g)) {
    const [path, hash] = url.split('#');
    let file = path ? join('dist', decodeURIComponent(path.split('?')[0])) : page;
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) errors.push(`${page}: ${url} does not exist`);
    else if (hash && hash !== 'top' && file.endsWith('.html') && !readFileSync(file, 'utf8').includes(`id="${hash}"`)) errors.push(`${page}: nothing has the id in ${url}`);
  }
}

const before = readFileSync('api/_facts.json', 'utf8');
execFileSync(process.execPath, ['scripts/gen-facts.mjs']);
if (readFileSync('api/_facts.json', 'utf8') !== before) errors.push('api/_facts.json was out of date with src/data. It has been regenerated: commit it.');

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`${pages.length} pages checked: links, assets and chat facts are fine.`);
