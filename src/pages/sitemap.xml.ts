import type { APIRoute } from 'astro';
import { DOCS_PROJECTS } from '../data/docs';

const SITE = 'https://envoku.github.io';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const entries = [
    { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0' },
    ...DOCS_PROJECTS.flatMap((project) =>
      project.nav.map((item) => ({
        loc: `${SITE}${item.href}`,
        changefreq: 'daily',
        priority: item.slug === 'overview' ? '0.9' : '0.8',
      })),
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
