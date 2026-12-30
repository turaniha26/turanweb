// Opens the built site in the browser that is already installed (Chrome or Firefox) and tests it like a visitor: every page on a phone and a desktop (accessibility with axe-core, layout, images, console), then menu, language, theme, in-page links, keyboard and a failed download.
// Run `npm run build` first, then `npm run check:browser`. Only some tests: npm run check:browser -- theme team
// Screenshots of every page in .cache/shots/: npm run check:browser -- --shots    Another browser: BROWSER_PATH=/path/to/browser npm run check:browser
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { availableParallelism } from 'node:os';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer, { type Page } from 'puppeteer-core';

const WINDOWS = Math.min(6, availableParallelism()); // browser windows that test side by side
const root = new URL('../', import.meta.url);
const dist = new URL('frontend/dist/', root);
const words = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const shots = process.argv.includes('--shots');

// --- The site on a server that behaves like GitHub Pages: folder address without "/" → 301, unknown address → 404.html with status 404, browsers may keep a file for 10 minutes but not a 404 ---
const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const isFile = (u: URL) => existsSync(u) && statSync(u).isFile();
const axe = readFileSync(fileURLToPath(import.meta.resolve('axe-core/axe.min.js')));

/** `site.gone`: files matching this answer 404, as if a new version of the site had removed them. */
async function serve(gone?: RegExp) {
  const site = { base: '', gone };
  const server = createServer((req, res) => {
    const pathname = (req.url ?? '/').split('?')[0].replace(/\/+/g, '/'); // like GitHub, "//team/" is answered as "/team/"
    const target = new URL(`.${pathname}`, dist);
    if (pathname === '/axe.js') return void res.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'max-age=600' }).end(axe);
    const send = (status: number, f: URL) => { res.writeHead(status, { 'content-type': TYPES[extname(f.pathname)] ?? 'application/octet-stream', ...(status === 200 && { 'cache-control': 'max-age=600' }) }).end(readFileSync(f)); };
    if (site.gone?.test(pathname)) return send(404, new URL('404.html', dist));
    if (!pathname.endsWith('/') && isFile(target)) return send(200, target);
    if (pathname.endsWith('/') && isFile(new URL('index.html', target))) return send(200, new URL('index.html', target));
    if (isFile(new URL(`.${pathname}/index.html`, dist))) return res.writeHead(301, { location: `${pathname}/` }).end();
    send(404, new URL('404.html', dist));
  });
  await new Promise<void>((ok) => { server.listen(0, '127.0.0.1', ok); });
  site.base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return site;
}
const site = await serve();

// --- The browser, with its own empty profile in .cache/ (not in /tmp: a Firefox installed as a snap cannot read it) and a dark system setting ---
const CANDIDATES = [process.env.BROWSER_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/snap/bin/chromium', '/snap/bin/firefox', '/usr/bin/firefox',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Firefox.app/Contents/MacOS/firefox',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files/Mozilla Firefox/firefox.exe'];
const executablePath = CANDIDATES.find((p) => p && existsSync(p));
if (!executablePath) throw new Error('No Chrome or Firefox found. Set BROWSER_PATH to the browser program.');
const cache = fileURLToPath(new URL('.cache/', root));
mkdirSync(cache, { recursive: true });
const firefox = /firefox/i.test(executablePath);
const userDataDir = mkdtempSync(`${realpathSync(cache)}/profile-`);
const browser = await puppeteer.launch({
  browser: firefox ? 'firefox' : 'chrome', executablePath, userDataDir, headless: true,
  args: firefox ? ['--no-remote'] : ['--no-sandbox'],
  extraPrefsFirefox: { 'layout.css.prefers-color-scheme.content-override': 0 },
});

// --- Tools for the tests ---
type View = { width: number; height: number };
const PHONE: View = { width: 390, height: 844 };
const DESKTOP: View = { width: 1440, height: 900 };

/** Waits until the page is drawn again, for example after a new window size. */
const drawn = (page: Page) => page.evaluate(() => new Promise<void>((done) => { requestAnimationFrame(() => requestAnimationFrame(() => done())); }));
/** Waits until scroll handlers, effects and short transitions have finished. */
const settle = (page: Page) => page.evaluate(() => new Promise<void>((done) => { requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 250))); }));
const ready = (page: Page) => page.waitForFunction(() => Object.keys(document.getElementById('root') ?? {}).some((k) => k.startsWith('__reactContainer')), { timeout: 8000 });
const click = (page: Page, selector: string) => page.$eval(selector, (el) => { (el as HTMLElement).click(); });
const scrollTop = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
/** Browsers draw the focus ring only in the window in front, and the other tests have windows too. */
async function inFront(page: Page) {
  await page.bringToFront();
  await page.waitForFunction(() => document.hasFocus(), { timeout: 4000 }).catch(() => {});
}
/** Follows a link inside the site and waits for the new page. */
async function go(page: Page, selector: string, path: string) {
  await click(page, selector);
  await page.waitForFunction((p) => location.pathname === p && !document.querySelector('[role=status]'), { timeout: 8000 }, path);
  await settle(page);
}

/** A browser window that is used again for many tests: opening one takes longer than most tests. It is a window and not a tab because browsers slow down background tabs. */
async function openWindow() {
  const context = await browser.createBrowserContext();
  const page = await context.newPage({ type: 'window' });
  if (!firefox) {
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await page.emulateFocusedPage(true); // Chrome can treat every window as the one in front
  }
  const problems: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warn') problems.push(m.text().slice(0, 200)); });
  page.on('pageerror', (e) => { problems.push(String(e instanceof Error ? e.message : e).slice(0, 200)); });
  return {
    page, problems,
    /** Loads an address and waits until the page works. Returns the status code of the answer. */
    async visit(address: string, view = DESKTOP) {
      if (new URL(address, site.base).pathname === new URL(page.url()).pathname) await page.goto('about:blank'); // or it would be a reload, which keeps the old scroll position
      await page.setViewport(view);
      problems.length = 0;
      const response = await page.goto(/^http/.test(address) ? address : site.base + address, { waitUntil: 'load' });
      await ready(page);
      return response?.status();
    },
    /** The next test starts like a first visit. */
    forget: () => page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }),
    close: () => context.close().catch(() => {}),
  };
}

type Window = Awaited<ReturnType<typeof openWindow>>;
type Run = (check: (ok: boolean, problem: string) => void, w: Window) => Promise<void>;
const tests: { name: string; run: Run }[] = [];
const test = (name: string, run: Run) => { if (words.length === 0 || words.some((w) => name.includes(w))) tests.push({ name, run }); };

// --- 1. Every page ---
const pages = [...readFileSync(new URL('sitemap.xml', dist), 'utf8').matchAll(/<loc>https?:\/\/[^/]+(.*?)<\/loc>/g)].map((m) => m[1]);
const first = (html: string, re: RegExp) => html.match(re)?.[1] ?? '';

/** Accessibility rules (WCAG 2.2 AA and best practice) that the page breaks right now. */
const accessibility = (page: Page) => page.evaluate(async () => {
  const run = (window as unknown as { axe: { run: (d: Document, o: object) => Promise<{ violations: { id: string; help: string; nodes: { target: string[] }[] }[] }> } }).axe.run;
  const { violations } = await run(document, { resultTypes: ['violations'], runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
  return violations.map((v) => `${v.id} (${v.help}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
});
/** Elements that stick out of the screen. <body> clips them, so nobody would notice that something is cut off. */
const sticksOut = (page: Page) => page.evaluate(() => {
  const screen = document.documentElement.clientWidth;
  const scrolls = (e: Element | null): boolean => !!e && e !== document.body && (/(auto|scroll|hidden|clip)/.test(getComputedStyle(e).overflowX) || scrolls(e.parentElement));
  return [...document.querySelectorAll('body *')].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && (r.right > screen + 1 || r.left < -1) && getComputedStyle(e).visibility !== 'hidden' && !scrolls(e.parentElement);
  }).slice(0, 3).map((e) => `<${e.tagName.toLowerCase()}> "${(e.textContent ?? '').trim().slice(0, 30)}"`);
});
/** The colour of the browser's own bar (theme-color) and of the page. */
const colours = (page: Page) => page.evaluate(() => {
  const hex = (rgb: string) => `#${(rgb.match(/\d+/g) ?? []).slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`;
  return {
    scheme: getComputedStyle(document.documentElement).colorScheme,
    page: hex(getComputedStyle(document.body).backgroundColor),
    bar: [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')].find((m) => matchMedia(m.media).matches)?.content,
  };
});

for (const path of [...pages, '/yok/', '/en/projects/none/']) {
  test(path, async (check, { page, problems, visit }) => {
    const known = pages.includes(path);
    const status = await visit(path);
    check(status === (known ? 200 : 404), `answered with status ${status}`);
    const facts = await page.evaluate(async () => {
      const images = [...document.images];
      for (const i of images) i.loading = 'eager';
      await Promise.all(images.map((i) => i.decode().catch(() => {})));
      const meta = (s: string) => [...document.head.querySelectorAll(s)];
      return {
        lang: document.documentElement.lang, title: document.title,
        h1: document.querySelectorAll('h1').length,
        current: document.querySelectorAll('header nav [aria-current="page"]').length,
        broken: images.filter((i) => !i.naturalWidth).map((i) => i.src),
        description: meta('meta[name="description"]').map((m) => m.getAttribute('content')),
        canonical: meta('link[rel="canonical"]').map((m) => m.getAttribute('href')),
        robots: meta('meta[name="robots"]')[0]?.getAttribute('content'),
      };
    });
    check(facts.lang === (path.startsWith('/en/') ? 'en' : 'tr'), `<html lang> is "${facts.lang}"`);
    check(facts.h1 === 1, `has ${facts.h1} <h1> headings`);
    check(facts.current === (known ? 1 : 0) || path.startsWith('/en/projects/'), `${facts.current} menu links are marked as the current page`);
    check(facts.broken.length === 0, `broken images: ${facts.broken}`);
    check(facts.description.length === 1 && facts.canonical.length === 1, 'has more than one description or canonical link');
    check(facts.robots === (known ? 'index, follow' : 'noindex'), `robots is "${facts.robots}"`);
    // The browser must say the same as the HTML that search engines and share previews read
    if (known) {
      const html = await (await fetch(site.base + path)).text();
      check(html.includes(`<title>${facts.title.replaceAll('&', '&amp;')}</title>`), `the title changes to "${facts.title}" in the browser`);
      check(first(html, /rel="canonical" href="(.*?)"/) === facts.canonical[0], `canonical changes to ${facts.canonical[0]} in the browser`);
    } else check(/bulunamad|not found/i.test(facts.title), `title is "${facts.title}"`);

    // First a desktop with the dark theme (from the system setting), then a phone with the light theme (from the button)
    await page.addScriptTag({ url: '/axe.js' });
    for (const [look, scheme, widths, height] of [['desktop-dark', 'dark', [768, 1024, 1920, 1440], 900], ['phone-light', 'light', [320, 390], 844]] as const) {
      if (scheme === 'light') { await click(page, 'header button'); await settle(page); }
      const c = await colours(page);
      check(c.scheme === scheme, `${look}: browser controls are drawn for "${c.scheme}"`);
      check(c.bar === c.page, `${look}: theme-color is ${c.bar}, the page is ${c.page}`);
      for (const width of widths) {
        await page.setViewport({ width, height });
        await drawn(page);
        const out = await sticksOut(page);
        check(out.length === 0, `sticks out of a ${width}px wide screen: ${out}`);
      }
      const broken = await accessibility(page);
      check(broken.length === 0, `${look}, accessibility: ${broken.join('; ')}`);
      if (shots) await page.screenshot({ path: `${cache}shots/${look}${path === '/' ? '-home' : path.slice(0, -1).replaceAll('/', '-')}.png` as `${string}.png`, fullPage: true });
    }
    const said = problems.filter((p) => known || !p.includes('404')); // Chrome reports the 404 answer of an unknown page here
    check(said.length === 0, `console: ${said.join(' / ')}`);
  });
}

// --- 2. Moving around ---
test('menu: a new page opens at the top and gets the focus, "back" returns to the old place', async (check, { page, visit }) => {
  await visit('/');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await settle(page);
  const before = await scrollTop(page);
  await go(page, '#contact a[href="/sponsors/"]', '/sponsors/');
  check(await scrollTop(page) === 0, `the new page opens at ${await scrollTop(page)}px`);
  check(await page.evaluate(() => document.activeElement?.id) === 'main', 'the focus is not on the new page');
  await page.evaluate(() => window.history.back());
  await page.waitForFunction(() => location.pathname === '/');
  await settle(page);
  check(before > 500 && Math.abs(await scrollTop(page) - before) < 50, `"back" returns to ${await scrollTop(page)}px instead of ${before}px`);
});

test('section links: from another page to a section and back again', async (check, { page, visit }) => {
  for (const view of [PHONE, DESKTOP]) {
    await visit('/', view);
    await page.evaluate(() => document.getElementById('team')!.scrollIntoView());
    await settle(page);
    const before = await scrollTop(page);
    await go(page, 'a[href="/team/#dep-software"]', '/team/');
    const place = await page.evaluate(() => ({ heading: document.getElementById('dep-software-title')!.getBoundingClientRect().top, focus: document.activeElement?.id }));
    check(place.heading > 40 && place.heading < 200 && place.focus === 'dep-software', `${view.width}px: the heading is at ${Math.round(place.heading)}px and the focus on "${place.focus}"`);
    await page.evaluate(() => window.history.back());
    await page.waitForFunction(() => location.pathname === '/');
    await settle(page);
    check(Math.abs(await scrollTop(page) - before) < 50, `${view.width}px: "back" returns to ${await scrollTop(page)}px instead of ${before}px`);
  }
});

test('projects: the whole row opens the project, and each project leads to the next', async (check, { page, visit }) => {
  for (const [address, photo] of [['/', '#aircraft li img'], ['/projects/', 'main li img']]) {
    await visit(address);
    const at = await page.$eval(photo, (img) => { img.scrollIntoView({ block: 'center' }); const b = img.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; });
    await page.mouse.click(at.x, at.y);
    await page.waitForFunction(() => /^\/projects\/.+\/$/.test(location.pathname), { timeout: 4000 }).catch(() => {});
    check(await page.evaluate(() => /^\/projects\/.+\/$/.test(location.pathname)), `a click on the first photo of ${address} does not open the project`);
  }
  const seen = new Set<string>();
  for (let path = await page.evaluate(() => location.pathname); !seen.has(path); path = await page.evaluate(() => location.pathname)) {
    seen.add(path);
    const next = await page.$eval('article > a', (a) => (a as HTMLAnchorElement).pathname);
    await go(page, 'article > a', next);
  }
  const all = pages.filter((x) => /^\/projects\/./.test(x)).length;
  check(seen.size === all, `the "next project" links lead through ${seen.size} of ${all} projects`);
});

test('address: /index.html, /team, //team/ and /EN/Team/ show the right page', async (check, { page, visit }) => {
  for (const [address, path, heading] of [['/index.html', '/', 'Turan'], ['/team', '/team/', 'Ekip'], ['//team/', '/team/', 'Ekip'], ['/en//team/', '/en/team/', 'Team'], ['/en/team/index.html', '/en/team/', 'Team'], ['/EN/Team/', '/EN/Team/', 'Team']]) {
    await visit(address);
    const now = await page.evaluate(() => ({ path: location.pathname, h1: document.querySelector('h1')?.textContent ?? '' }));
    check(now.path === path && now.h1.startsWith(heading), `${address} shows "${now.h1}" at ${now.path}`);
  }
});

test('language: the switch never mixes two languages and keeps the place on the page', async (check, { page, visit }) => {
  await visit('/team/');
  await page.evaluate(() => { window.scrollTo(0, 900); document.querySelector('header')!.dataset.same = 'yes'; });
  await settle(page);
  const before = await scrollTop(page);
  const seen = await page.evaluate(async () => {
    const states: string[] = [];
    const look = () => { const s = ['h1', 'header nav a', '#leaders-title', 'footer h2'].map((q) => document.querySelector(q)?.textContent).join(' | '); if (states.at(-1) !== s) states.push(s); };
    look();
    const observer = new MutationObserver(look);
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    const link = document.querySelector<HTMLElement>('header a[hreflang]')!;
    link.focus({ preventScroll: true });
    link.click();
    for (const end = performance.now() + 600; performance.now() < end; await new Promise(requestAnimationFrame)) look();
    observer.disconnect();
    return states;
  });
  check(seen.length === 2, `went through these states: ${seen.join(' → ')}`);
  const now = await page.evaluate(() => ({ path: location.pathname, lang: document.documentElement.lang, focus: document.activeElement?.getAttribute('hreflang'), same: document.querySelector('header')?.dataset.same }));
  check(now.path === '/en/team/' && now.lang === 'en', `ended at ${now.path} with lang "${now.lang}"`);
  check(now.focus === 'tr', 'the focus left the switch');
  check(now.same === 'yes', 'the page frame was built again, so the switch cannot slide');
  check(Math.abs(await scrollTop(page) - before) < 80, `the page jumped from ${before}px to ${await scrollTop(page)}px`);
});

test('theme: follows the system, then the visitor\'s choice, also after a reload', async (check, { page, visit }) => {
  await visit('/');
  const look = () => page.evaluate(() => ({ scheme: getComputedStyle(document.documentElement).colorScheme, button: document.querySelector<HTMLElement>('header button')!.innerText, logo: [...document.querySelectorAll<HTMLImageElement>('header img')].filter((i) => i.offsetWidth > 0).map((i) => i.src.split('/').at(-1)).join() }));
  const system = await look();
  check(system.scheme === 'dark' && system.button.includes('Açık temaya geç') && system.logo === 'turan-light.svg', `dark system: ${JSON.stringify(system)}`);
  await click(page, 'header button');
  const chosen = await look();
  check(chosen.scheme === 'light' && chosen.button.includes('Koyu temaya geç') && chosen.logo === 'turan-dark.svg', `after one click: ${JSON.stringify(chosen)}`);
  await page.reload({ waitUntil: 'load' });
  await ready(page);
  check((await look()).scheme === 'light', 'the choice is lost after a reload');
  const bar = await page.evaluate(() => [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')].map((m) => m.content).join());
  check(bar === '#f3f3f3,#f3f3f3', `theme-color is ${bar}`);
});

// --- 3. Long pages ---
for (const [width, height] of [[390, 780], [768, 1024], [1440, 900], [2560, 1440]]) {
  test(`team: the department strip leads to its sections and marks them (${width}x${height})`, async (check, { page, visit }) => {
    await visit('/team/', { width, height });
    const marked = () => page.evaluate(() => document.querySelector('nav [aria-current="location"]')?.getAttribute('href')?.split('#')[1] ?? 'none');
    check(await marked() === 'none', `at the top "${await marked()}" is marked`);
    const places: number[] = [];
    for (const id of ['alumni', 'dep-pr', 'dep-design', 'dep-mechanical', 'dep-software']) {
      await click(page, `nav a[href$="#${id}"]`);
      await settle(page);
      places.push(await scrollTop(page));
      const r = await page.evaluate((i) => ({ heading: document.getElementById(`${i}-title`)!.getBoundingClientRect().top, strip: document.querySelector(`nav a[href$="#${i}"]`)!.closest('nav')!.getBoundingClientRect().bottom, focus: document.activeElement?.id }), id);
      check(await marked() === id, `after a click on ${id}, "${await marked()}" is marked`);
      check(r.heading >= r.strip && r.heading < height, `the heading of ${id} is at ${Math.round(r.heading)}px, the strip ends at ${Math.round(r.strip)}px`);
      check(r.focus === id, `the focus is on "${r.focus}" instead of ${id}`);
    }
    await page.evaluate(() => window.history.back());
    await settle(page);
    check(Math.abs(await scrollTop(page) - places[3]) < 5, `"back" goes to ${await scrollTop(page)}px instead of ${places[3]}px`);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await settle(page);
    check(await marked() === 'alumni', `at the end "${await marked()}" is marked`);
  });
}

test('team: the lead photo ends on one line with the last member row on wide screens', async (check, { page, visit }) => {
  await visit('/team/');
  for (const width of [960, 1024, 1280, 1440, 1920]) {
    await page.setViewport({ width, height: 900 });
    await drawn(page);
    const uneven = await page.evaluate(() => [...document.querySelectorAll('[id^=dep-]:is(section)')].flatMap((s) => {
      const [lead, last] = [s.firstElementChild!.lastElementChild!, s.lastElementChild!.lastElementChild!].map((e) => e.getBoundingClientRect());
      return Math.abs(lead.bottom - last.bottom) > 1 || lead.height < 200 ? [`${s.id}: photo ${Math.round(lead.width)}x${Math.round(lead.height)}, ${Math.round(lead.bottom - last.bottom)}px lower`] : [];
    }));
    check(uneven.length === 0, `${width}px: ${uneven.join('; ')}`);
  }
});

for (const width of [1440, 1600, 1680, 1920, 2560]) {
  test(`home: the lists in the side margins are complete or hidden at ${width}px`, async (check, { page, visit }) => {
    await visit('/', { width, height: 900 });
    await page.evaluate(() => document.getElementById('aircraft')!.scrollIntoView());
    await settle(page);
    const { lists, text } = await page.evaluate(() => {
      const box = (els: Element[]) => { const r = els.map((e) => e.getBoundingClientRect()); return { left: Math.min(...r.map((x) => x.left)), right: Math.max(...r.map((x) => x.right)) }; };
      return { lists: [...document.querySelectorAll('nav[data-shown]')].filter((n) => getComputedStyle(n).display !== 'none').map((n) => box([...n.querySelectorAll('a')])), text: box([document.querySelector('#aircraft h2')!, document.querySelector('#aircraft ul')!]) };
    });
    check(lists.length === (width >= 1680 ? 2 : 0), `${lists.length} lists are shown`);
    for (const l of lists) check(l.left >= 8 && l.right <= width - 8 && (l.right < text.left || l.left > text.right), `a list from ${Math.round(l.left)} to ${Math.round(l.right)}px is cut off or covers the text (${Math.round(text.left)} to ${Math.round(text.right)}px)`);
  });
}

test('sponsors: the strip shows at most five logos; where it scrolls, the arrow keys move it', async (check, { page, visit }) => {
  for (const view of [PHONE, { width: 1024, height: 800 }, DESKTOP]) {
    await visit('/sponsors/', view);
    const strip = () => page.$eval('[role=region]', (e) => ({ visible: e.clientWidth / e.querySelector('li')!.getBoundingClientRect().width, scrolls: e.scrollWidth > e.clientWidth + 1, at: e.scrollLeft }));
    const s = await strip();
    check(Math.abs(s.visible - (view.width < 768 ? 2.3 : 5)) < 0.05, `${s.visible.toFixed(2)} logos fit at ${view.width}px`);
    check(await page.$eval('[role=region]', (e) => (e as HTMLElement).tabIndex === 0) === s.scrolls, `the strip is ${s.scrolls ? 'not ' : ''}a stop for the Tab key at ${view.width}px`);
    if (s.scrolls) {
      await page.focus('[role=region]');
      await page.keyboard.press('ArrowRight');
      await settle(page);
      check((await strip()).at > 0, `the arrow key does not move the strip at ${view.width}px`);
    }
  }
});

test('keyboard: skip link first, every focus ring is visible and complete', async (check, { page, visit }) => {
  for (const view of [PHONE, DESKTOP]) {
    await visit('/team/', view);
    /** The focused control, and whether a scrolling box around it cuts off its ring. */
    const ring = async () => { await inFront(page); return page.evaluate(() => {
      const el = document.activeElement!;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const room = parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset);
      let cut = false;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const b = p.getBoundingClientRect();
        if (/(auto|scroll|hidden)/.test(getComputedStyle(p).overflowX) && (r.top - room < b.top - 0.5 || r.bottom + room > b.bottom + 0.5)) cut = true;
      }
      return { text: (el.textContent ?? '').trim().slice(0, 25), visible: s.outlineStyle === 'solid' && r.bottom > 0, cut };
    }); };
    await inFront(page);
    await page.keyboard.press('Tab');
    const skip = await ring();
    check(skip.text === 'İçeriğe geç' && skip.visible, `the first Tab reaches "${skip.text}"`);
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press('Tab');
      const r = await ring();
      check(r.visible && !r.cut, `the ring of "${r.text}" is ${r.cut ? 'cut off' : 'missing'} at ${view.width}px`);
    }
    for (const which of ['first', 'last'] as const) {
      await page.evaluate((w) => { const links = document.querySelectorAll<HTMLElement>('main nav a'); links[w === 'first' ? 0 : links.length - 1].focus(); }, which);
      const r = await ring();
      check(!r.cut, `the ring of "${r.text}" in the department strip is cut off at ${view.width}px`);
    }
    await page.reload({ waitUntil: 'load' });
    await ready(page);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    check(await page.evaluate(() => document.activeElement?.id) === 'main', 'the skip link does not lead to the content');
  }
});

// --- 4. The site was updated while a tab was open: the file of the next page is gone ---
test('update: a missing page file ends in the new page, or in a message with a button', async (check, { page, visit }) => {
  const old = await serve(/\/assets\/History-/);
  const heading = (text: string) => page.waitForFunction((t) => location.pathname === '/history/' && document.querySelector('h1')?.textContent === t, { timeout: 8000 }, text);
  await visit(`${old.base}/`);
  await click(page, 'header nav a[href="/history/"]');
  await heading('Geçmiş'); // reloaded by itself: the prerendered page can be read

  await visit(`${old.base}/`);
  await page.evaluate(() => { sessionStorage.setItem('reloaded-at', String(Date.now())); });
  await click(page, 'header nav a[href="/history/"]');
  await heading('Sayfa açılamadı');
  check(await page.evaluate(() => document.querySelectorAll('header nav a').length) === 5, 'the menu is gone');
  old.gone = undefined;
  await click(page, 'main button');
  await heading('Geçmiş');
});

// --- Run them side by side. A failed test gets a second try, so that a slow moment of the computer is not reported as a bug. ---
if (shots) {
  rmSync(`${cache}shots`, { recursive: true, force: true }); // no old pictures among the new ones
  mkdirSync(`${cache}shots`, { recursive: true });
}
const started = Date.now();
const total = tests.length;
let failed = 0;

async function attempt(run: Run, w: Window) {
  const problems: string[] = [];
  try {
    await run((ok, problem) => { if (!ok) problems.push(problem); }, w);
    await w.forget();
  } catch (e) {
    problems.push(e instanceof Error ? e.message : String(e));
  }
  return problems;
}

async function worker() {
  let w = await openWindow();
  for (let t = tests.shift(); t; t = tests.shift()) {
    const firstTry = await attempt(t.run, w);
    if (firstTry.length === 0) continue;
    await w.close();
    w = await openWindow();
    const problems = await attempt(t.run, w);
    if (problems.length === 0) { console.log(`note ${t.name}: passed only on the second try (${firstTry.join('; ')})`); continue; }
    failed++;
    console.error(`FAIL ${t.name}\n${problems.map((p) => `     - ${p}`).join('\n')}`);
    // On GitHub also on the summary page of the run: the log can only be read with an account
    if (process.env.GITHUB_ACTIONS) console.log(`::error title=${t.name.replace(/[:,]/g, ' ')}::${problems.join(' / ').replaceAll('%', '%25').replaceAll('\n', ' ')}`);
  }
}
try {
  await Promise.all(Array.from({ length: WINDOWS }, worker));
} finally {
  await browser.close().catch(() => {});
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 3 });
}
const summary = `${total} tests in ${Math.round((Date.now() - started) / 1000)} s with ${firefox ? 'Firefox' : 'Chrome'}`;
if (failed) console.error(`FAIL browser check: ${failed} of ${summary}`);
else console.log(`ok   browser check: ${summary}`);
process.exit(failed ? 1 : 0);
