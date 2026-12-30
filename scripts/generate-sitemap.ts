// Writes frontend/dist/sitemap.xml and robots.txt for the pages that scripts/prerender.ts wrote. Run by `npm run build -w frontend`.
import { readdirSync, writeFileSync } from 'node:fs';
import { SITE_URL } from '../frontend/src/app/links.ts';

const dist = new URL('../frontend/dist/', import.meta.url);
const pages = readdirSync(dist, { recursive: true, encoding: 'utf8' })
  .filter((f) => /(^|[\\/])index\.html$/.test(f))
  .map((f) => `/${f.replaceAll('\\', '/').slice(0, -'index.html'.length)}`);
// Turkish addresses in reading order; every page exists in both languages (scripts/check-dist.ts proves it).
const turkish = pages.filter((p) => !p.startsWith('/en/')).sort();

const urls = turkish.flatMap((path) => [path, `/en${path}`].map((address) => `  <url>
    <loc>${SITE_URL}${address}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${SITE_URL}${path}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en${path}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${path}"/>
  </url>`));

writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} urls`);
