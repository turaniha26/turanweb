// Writes a ready-made HTML file for every public page (TR + EN) and the 404 page after the build, so text shows before any JS runs. Run by `npm run build -w frontend`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import type * as Server from '../frontend/src/entry-server.tsx';

const dist = new URL('../frontend/dist/', import.meta.url);
const server = (await import(new URL('../frontend/dist-ssr/entry-server.js', import.meta.url).href)) as typeof Server;
const manifest: Record<string, { file: string; css?: string[]; imports?: string[] }> = JSON.parse(readFileSync(new URL('.vite/manifest.json', dist), 'utf8'));

/** Replaces exactly one place in the shell. A function as replacement keeps "$" in our texts literal; a missing place stops the build. */
function put(html: string, search: string | RegExp, value: string) {
  if (html.search(search) < 0) throw new Error(`prerender: ${search} not found in dist/index.html`);
  return html.replace(search, () => value);
}

// The main stylesheet is inlined into every page: one less render-blocking request on slow mobile networks.
const rawShell = readFileSync(new URL('index.html', dist), 'utf8');
const mainCss = rawShell.match(/<link rel="stylesheet"[^>]* href="\/(assets\/[^"]+\.css)">/);
if (!mainCss) throw new Error('prerender: main stylesheet not found in dist/index.html');
const shell = put(rawShell, mainCss[0], `<style>${readFileSync(new URL(mainCss[1], dist), 'utf8')}</style>`)
  .replace(/^ *(?:<!--.*-->|\/\/.*)\n/gm, ''); // the comments in index.html are for us, not for visitors
const inShell = (f: string) => rawShell.includes(f);

/** CSS and JS files a lazy page needs, following its imports, so the HTML is styled before the chunk loads. */
function assets(source: string) {
  if (!manifest[source]) throw new Error(`prerender: ${source} is not in the Vite manifest`);
  const css = new Set<string>();
  const js = new Set<string>();
  const walk = (key: string) => {
    const e = manifest[key];
    if (js.has(e.file)) return;
    js.add(e.file);
    e.css?.forEach((c) => css.add(c));
    e.imports?.forEach(walk);
  };
  walk(source);
  return [
    ...[...css].filter((f) => !inShell(f)).map((f) => `<link rel="stylesheet" href="/${f}">`),
    ...[...js].filter((f) => !inShell(f)).map((f) => `<link rel="modulepreload" href="/${f}">`),
  ];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function write(url: string, file: string, extra: string[], rootAttributes = '') {
  const { html, meta } = await server.render(url);
  const tags = meta.tags.map(({ el, id, attr, value }) => `<${el} ${Object.entries({ ...id, [attr]: value }).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')}>`);
  let out = put(shell, '<html lang="tr">', `<html lang="${meta.lang}">`);
  out = put(out, /<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`);
  out = put(out, '</head>', `  ${[...tags, ...extra].join('\n    ')}\n  </head>`);
  out = put(out, '<div id="root"></div>', `<div id="root"${rootAttributes}>${html}</div>`);
  const target = new URL(`.${file}`, dist);
  mkdirSync(new URL('.', target), { recursive: true });
  writeFileSync(target, out);
}

const pages = await server.pages();
for (const { url, source } of pages) await write(url, `${url}index.html`, source ? assets(source) : []);
// One file answers every unknown address in both languages; main.tsx renders it again for the real address.
await write(server.NOT_FOUND, '/404.html', [], ' data-fallback');
// Only this script needs the manifest: do not publish it.
rmSync(new URL('.vite/', dist), { recursive: true });
console.log(`prerender: wrote ${pages.length} pages + 404.html`);
