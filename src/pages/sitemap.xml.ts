import type { APIRoute } from 'astro';
import { projects } from '../data/projects';

/** Built from the project list, so a new project page is never missing from the sitemap. */
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/work/', ...projects.map((p) => `/work/${p.slug}/`), '/Afolabi-Peter-CV.pdf'];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
