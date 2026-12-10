// Writes a ready-made HTML file for every public page (TR + EN) after the build, so text shows before any JS runs. Run by `npm run build -w frontend`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = process.env.SITE_URL ?? 'https://preview.turanteam.tr';
const dist = new URL('../frontend/dist/', import.meta.url);
const { render } = (await import(new URL('../frontend/dist-ssr/entry-server.js', import.meta.url).href)) as {
  render: (url: string, lang: 'tr' | 'en') => Promise<string>;
};

type Manifest = Record<string, { file: string; css?: string[]; imports?: string[] }>;
const manifest: Manifest = JSON.parse(readFileSync(new URL('.vite/manifest.json', dist), 'utf8'));
// The main stylesheet is inlined into every prerendered page: one less render-blocking request on slow mobile networks.
const rawShell = readFileSync(new URL('index.html', dist), 'utf8');
const mainCss = rawShell.match(/<link rel="stylesheet" crossorigin href="\/(assets\/[^"]+\.css)">/);
const shell = mainCss
  ? rawShell.replace(mainCss[0], `<style>${readFileSync(new URL(mainCss[1], dist), 'utf8')}</style>`) + `<!-- ${mainCss[1]} -->`
  : rawShell;
const locales = {
  tr: JSON.parse(readFileSync(new URL('../frontend/src/lib/i18n/locales/tr/common.json', import.meta.url), 'utf8')),
  en: JSON.parse(readFileSync(new URL('../frontend/src/lib/i18n/locales/en/common.json', import.meta.url), 'utf8')),
};

// Page key → source module (for its CSS/JS chunk in the manifest). Home is in the main bundle.
const PAGES = { '': null, projects: 'src/pages/Projects.tsx', team: 'src/pages/Team.tsx', history: 'src/pages/History.tsx', sponsors: 'src/pages/Sponsors.tsx' } as const;

/** CSS and JS files a lazy page needs, following its imports, so the HTML is styled before the chunk loads. */
function assets(src: string | null) {
  const css = new Set<string>();
  const js = new Set<string>();
  const walk = (key: string) => {
    const e = manifest[key];
    if (!e || js.has(e.file)) return;
    js.add(e.file);
    e.css?.forEach((c) => css.add(c));
    e.imports?.forEach(walk);
  };
  if (src) walk(src);
  return { css: [...css], js: [...js] };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const urlFor = (lang: 'tr' | 'en', page: string) => (lang === 'tr' ? `/${page}` : `/en${page ? `/${page}` : ''}`);

let count = 0;
for (const lang of ['tr', 'en'] as const) {
  for (const [page, src] of Object.entries(PAGES)) {
    const url = urlFor(lang, page);
    const body = await render(url, lang);
    const t = locales[lang];
    const title = page ? `${t.pages[page].title} | TURAN` : 'TURAN';
    const description = page ? t.pages[page].description : t.meta.description;
    const { css, js } = assets(src);
    const head = [
      ...css.filter((f) => !shell.includes(f)).map((f) => `<link rel="stylesheet" href="/${f}">`),
      ...js.filter((f) => !shell.includes(f)).map((f) => `<link rel="modulepreload" href="/${f}">`),
      `<link rel="canonical" href="${SITE}${url}">`,
      `<link rel="alternate" hreflang="tr" href="${SITE}${urlFor('tr', page)}">`,
      `<link rel="alternate" hreflang="en" href="${SITE}${urlFor('en', page)}">`,
      `<link rel="alternate" hreflang="x-default" href="${SITE}${urlFor('tr', page)}">`,
    ].join('\n    ');
    const html = shell
      .replace('<html lang="tr">', `<html lang="${lang}">`)
      .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
      .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${esc(description)}" />`)
      .replace('</head>', `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    const dir = new URL(`.${url === '/' ? '/' : `${url}/`}`, dist);
    mkdirSync(dir, { recursive: true });
    writeFileSync(new URL('index.html', dir), html);
    count++;
  }
}
console.log(`prerender: wrote ${count} pages`);
