// Writes frontend/dist/sitemap.xml and robots.txt after the build. Run by `npm run build -w frontend`.
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = process.env.SITE_URL ?? 'https://preview.turanteam.tr';
const dist = new URL('../frontend/dist/', import.meta.url);
const projects: { slug: string; published?: boolean }[] = JSON.parse(
  readFileSync(new URL('../content/projects/index.json', import.meta.url), 'utf8'),
);

const paths = ['/', '/projects', '/team', '/history', '/sponsors',
  ...projects.filter((p) => p.published !== false).map((p) => `/projects/${p.slug}`)];

const loc = (lang: 'tr' | 'en', path: string) => SITE + (lang === 'tr' ? path : `/en${path === '/' ? '' : path}`);

const urls = paths.flatMap((path) => (['tr', 'en'] as const).map((lang) => `  <url>
    <loc>${loc(lang, path)}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${loc('tr', path)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${loc('en', path)}"/>
  </url>`));

writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} urls`);
