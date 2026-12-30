// Checks the finished build in frontend/dist before it is published: every address answers, links and images exist, titles and descriptions are right, the design bans hold and the files stay small.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const dist = process.argv[2] ? new URL(`${process.argv[2].replace(/\/?$/, '/')}`, 'file://') : new URL('../frontend/dist/', import.meta.url);
const errors: string[] = [];
const fail = (where: string, what: string) => errors.push(`${where}: ${what}`);
const file = (path: string) => new URL(`.${path}`, dist);
const isFile = (path: string) => existsSync(file(path)) && statSync(file(path)).isFile();
const text = (path: string) => readFileSync(file(path), 'utf8');
/** GitHub Pages answers 200 without a redirect only for a real file, or for a folder address that ends in "/". */
const answers = (path: string) => (path.endsWith('/') ? isFile(`${path}index.html`) : isFile(path));
const one = (html: string, re: RegExp) => html.match(re)?.[1] ?? '';
const decode = (s: string) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// 1. Pages: exactly the addresses in the sitemap
const site = `https://${text('/CNAME').trim()}`;
const urls = [...text('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) fail('sitemap.xml', 'has no pages');
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();
const pages = new Map<string, string>();
for (const url of urls) {
  if (!url.startsWith(`${site}/`)) { fail(url, `does not start with ${site}/ (public/CNAME)`); continue; }
  const path = decodeURI(url.slice(site.length));
  if (!answers(path)) { fail(path, 'is in the sitemap, but the server would answer 404 or a redirect'); continue; }
  pages.set(path, text(`${path}index.html`));
}

for (const [path, html] of pages) {
  const head = html.slice(0, html.indexOf('</head>'));
  const body = html.slice(html.indexOf('<body>'));
  const lang = path.startsWith('/en/') ? 'en' : 'tr';
  if (one(html, /<html lang="(\w+)"/) !== lang) fail(path, `<html lang> is not "${lang}"`);
  // Title and description: present, a sensible length, not used twice
  const title = decode(one(head, /<title>(.*?)<\/title>/));
  const description = decode(one(head, /<meta name="description" content="(.*?)"/));
  if (title.length < 5 || title.length > 80) fail(path, `title has ${title.length} characters (5-80): "${title}"`);
  if (description.length < 50 || description.length > 170) fail(path, `description has ${description.length} characters (50-170)`);
  for (const [kind, value, seen] of [['title', title, titles], ['description', description, descriptions]] as const) {
    if (seen.has(lang + value)) fail(path, `same ${kind} as ${seen.get(lang + value)}`);
    seen.set(lang + value, path);
  }
  // Search engines: one canonical (this address) and a pair of language links that both answer
  if (one(head, /<link rel="canonical" href="(.*?)"/) !== site + encodeURI(path)) fail(path, `canonical is "${one(head, /<link rel="canonical" href="(.*?)"/)}"`);
  for (const l of ['tr', 'en', 'x-default']) {
    const href = one(head, new RegExp(`<link rel="alternate" hreflang="${l}" href="(.*?)"`));
    if (!href.startsWith(site) || !answers(decodeURI(href.slice(site.length)))) fail(path, `hreflang ${l} points to "${href}"`);
  }
  // Share card
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image']) if (!head.includes(`property="${p}"`)) fail(path, `${p} is missing`);
  const card = one(head, /property="og:image" content="(.*?)"/);
  if (card && !isFile(card.replace(site, ''))) fail(path, `share image does not exist: ${card}`);
  // Structure
  const h1 = body.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) fail(path, `has ${h1} <h1> headings`);
  if (/role="status"/.test(body)) fail(path, 'was published in its loading state');
  // Images: a real file and an alt attribute
  for (const [tag] of body.matchAll(/<img [^>]*>/g)) {
    const src = one(tag, / src="(.*?)"/);
    if (!/ alt="/.test(tag)) fail(path, `image without alt: ${src}`);
    if (src.startsWith('/') && !isFile(src)) fail(path, `image does not exist: ${src}`);
  }
  // Links: every address on this site answers without a redirect, every #target exists
  const ids = new Set([...body.matchAll(/ id="(.*?)"/g)].map((m) => m[1]));
  for (const [, raw] of html.matchAll(/<(?:a|link|script)\b[^>]*? (?:href|src)="(.*?)"/g)) {
    const href = decode(raw);
    if (/^(https?:|mailto:|tel:)/.test(href)) { if (/^http:/.test(href)) fail(path, `insecure link: ${href}`); continue; }
    const [target, hash] = href.split('#');
    const address = target.split('?')[0];
    if (address && !answers(address)) fail(path, `link would redirect or 404: ${href}`);
    if (hash && hash !== 'top' && (!address || address === path) && !ids.has(hash)) fail(path, `link to a missing section: ${href}`);
  }
}

// 2. Design bans that can be read from the files (docs/design/AI-PATTERNS-TO-AVOID.md)
const assets = readdirSync(file('/assets/')).map((f) => `/assets/${f}`);
const css = assets.filter((f) => f.endsWith('.css')).map(text).join('\n');
for (const [name, re] of [['gradient', /gradient\(/], ['blur or glass', /backdrop-filter|blur\(/], ['gradient text', /background-clip:\s*text/], ['transition: all', /transition:\s*all\b/]] as const) {
  if (re.test(css)) fail('css', `banned pattern: ${name}`);
}
const words = [...pages.values()].map((h) => h.slice(h.indexOf('<body>')).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).join('\n');
for (const re of [/supercharge|unleash|elevate|seamless|empower|revolutioni[sz]e|lorem ipsum/i, /\bundefined\b|\bNaN\b|\[object Object\]/, /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u]) {
  const hit = words.match(re);
  if (hit) fail('text', `must not appear on the site: "${hit[0]}"`);
}

// 3. The member panel is phase 2: its code must not be in the public site (marker: see app/router.tsx)
if (assets.filter((f) => f.endsWith('.js')).some((f) => text(f).includes('member-panel'))) fail('panel', 'member panel code is in the build; VITE_ENABLE_PANEL must be false');

// 4. Weight, gzip (docs/system/ARCHITECTURE.md § 9)
const gz = (f: string) => gzipSync(readFileSync(file(f)), { level: 9 }).length / 1024;
const main = one([...pages.values()][0] ?? '', /<script type="module"[^>]* src="(.*?)"/);
const js = assets.filter((f) => f.endsWith('.js'));
const sizes: [string, number, number][] = [
  ['main JS', main ? gz(main) : Infinity, 140],
  ['all JS', js.reduce((s, f) => s + gz(f), 0), 155],
  ['all CSS', assets.filter((f) => f.endsWith('.css')).reduce((s, f) => s + gz(f), 0), 12],
  ['largest page', Math.max(0, ...[...pages.keys()].map((p) => gz(`${p}index.html`))), 20],
];
for (const [name, kb, limit] of sizes) if (kb > limit) fail(name, `${kb.toFixed(1)} KB gzip > ${limit} KB`);

if (errors.length) {
  console.error(`FAIL build check: ${errors.length} problem(s)\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`ok   build check: ${pages.size} pages, ${sizes.map(([n, kb, l]) => `${n} ${kb.toFixed(0)}/${l} KB`).join(', ')}`);
