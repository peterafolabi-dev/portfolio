import { readFile, stat } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';
import { cases } from '../src/data/cases';
import { buildFacts } from '../scripts/facts.mjs';

const SITE = 'https://portfolio-one-kappa-p2gg1ejjj4.vercel.app';

describe('portfolio data, routes and SEO files', () => {
  it('has unique slugs, local screenshots, valid destinations, and matching case studies', async () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    expect(projects).toHaveLength(9);
    expect(projects.filter((project) => project.status === 'implemented')).toHaveLength(6);
    expect(projects.filter((project) => project.status === 'concept')).toHaveLength(3);
    expect(Object.keys(cases)).toHaveLength(6);

    for (const project of projects) {
      expect(project.live.startsWith('https://')).toBe(true);
      expect(project.repo.startsWith('https://')).toBe(true);
      expect(project.img.startsWith('/img/')).toBe(true);
      expect((await stat(new URL(`../public${project.img}`, import.meta.url))).isFile()).toBe(true);
    }
  });

  it('keeps generated chatbot project status and copy tied to the source data', async () => {
    const stored = JSON.parse(await readFile(new URL('../api/_facts.json', import.meta.url), 'utf8'));
    expect(stored).toEqual(buildFacts());
    expect(stored.projects.filter((project: { status: string }) => project.status === 'concept')).toHaveLength(3);
  });

  it('keeps canonical metadata, robots and sitemap on the intended host with every project route', async () => {
    const astro = await readFile(new URL('../astro.config.mjs', import.meta.url), 'utf8');
    const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
    const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
    expect(astro).toContain(`site: '${SITE}'`);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
    expect(sitemap).toContain(`<loc>${SITE}/</loc>`);
    for (const project of projects) expect(sitemap).toContain(`<loc>${SITE}/work/${project.slug}/</loc>`);
  });
});
