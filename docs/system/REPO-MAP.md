# Repository Map

Every tracked path, what it is, and what it affects when changed. Plain Turkish version for beginners: `docs/guide/DOSYA-REHBERI.md`. Keep this file updated when files are added, moved or removed (Claude does this as part of logging in `docs/system/ARCHITECTURE.md` § 14).

Legend for **Affects**: 🌐 the live site · 🧪 CI result · 📦 the build output · 📄 docs only · 🔒 security / privacy

---

## Root

| Path | What it is | Affects when changed |
|---|---|---|
| `package.json` | npm workspaces (`frontend`, `packages/*`), Node `>=24`, root scripts `dev`, `build`, `lint`, `typecheck`, `validate:content`, `check:budgets`, `check:dist`, `check:browser`, `check` (all of them except `dev` and `check:browser`); the tools for the checks (oxlint, TypeScript, Zod, axe-core, puppeteer-core) | 🧪 📦 Every command and CI step |
| `package-lock.json` | Exact dependency versions | 🧪 📦 `npm ci` in CI; commit it with every dependency change |
| `.nvmrc` | Node 24 | 🧪 CI uses this version |
| `design/README.md`, `scripts/README.md`, `frontend/README.md`, `packages/shared/README.md` | Short folder introductions | 📄 |
| `.gitkeep` (in `design/` and in folders of `frontend/public/`) | Empty file that keeps an empty folder in git | — |
| `design/archive/experiments/` | Archived scroll animations, not in the build (removed from the site 2026-12-18); README explains how to restore | 📄 |
| `.gitignore` | Ignores `node_modules/`, `dist/`, `dist-ssr/`, `.env*` (except `.env.example` and `frontend/.env.production`), `INSPIRATION.md`, `.lighthouseci/`, `.cache/`, root `Screenshot*`, `docs/guide/roller/`, `*.pdf` (except in `frontend/public/`) | 🔒 What can leak into the public repo |
| `.gitattributes`, `.editorconfig` | The same file format on every computer: Unix line ends, UTF-8, 2 spaces | 📄 Every new line |
| `.oxlintrc.json` | Linter rules for the whole repo (`npm run lint`; a warning fails too) | 🧪 |
| `lighthouserc.json` | Lighthouse in CI on four pages (`/`, `/team/`, `/projects/`, `/en/`), one run each: accessibility ≥ 0.95 blocks; performance, best practices and SEO ≥ 0.90 only warn; Chrome flags | 🧪 CI pass/fail |
| `README.md` | Front door, in Turkish: 🧭 one-click upload/edit links to the work branch, coloured folder map, content examples, rules; developer section collapsed. Root, so GitHub shows it | 📄 Links break if folders move |
| `CLAUDE.md` | Rules for Claude in this repo (branch, stack, design, tools). Must stay at the root: Claude Code reads it there | 📄 How AI-assisted work behaves |
| `AGENTS.md` | The same rules for every other AI tool. Must stay at the root | 📄 Keep in step with `CLAUDE.md` |
| `SiteRevampadditions.md` | Everything the branch `SiteRevamp` changes compared with `main`, in plain Turkish | 📄 Update while the branch is open |
| `INSPIRATION.md` | Local only, gitignored: the source list | 🔒 Never commit |

## `.github/`

| Path | What it is | Affects |
|---|---|---|
| `workflows/ci.yml` | "Check and publish": on every push and pull request, and by hand. Job `check`: `npm ci` → `npm run check` → `npm run check:browser` (Chrome) → pack the site (only `main`) → Lighthouse. Job `publish`: only `main`, only after a green `check` → GitHub Pages | 🧪 Red/green on every commit · 🌐 What `preview.turanteam.tr` serves |
| `dependabot.yml` | Once a week opens pull requests with newer packages and GitHub Actions | 📦 Versions; `ci.yml` checks each request |

## `docs/` — all documentation, grouped by purpose

Start at `docs/README.md`. Naming rules: `docs/system/CONVENTIONS.md`.

| Path | What it is | Affects |
|---|---|---|
| `docs/README.md` | Index: which document to read for what, by role | 📄 |
| **`docs/project/`** | *Planning and people* | |
| `docs/project/ROADMAP.md` | Week-by-week plan, integration points, done criteria | 📄 |
| `docs/project/RESEARCH-SCHOOL-AND-TEAM.md` | Public facts about the school and team with sources and reliability | 📄 Input for H11/H12 copy |
| `docs/project/HUMAN-TASKS.md` | Tasks only people can do (H0…H48) | 📄 |
| `docs/project/GEREKEN-GORSELLER.md` | Every photo, video and logo the site still needs, with ratio, folder and file name (Turkish) | 📄 |
| `docs/project/GEREKEN-METINLER.md` | Every text the site still needs (TR + EN), page by page, with length and source rules (Turkish) | 📄 |
| **`docs/system/`** | *How the system is built* | |
| `docs/system/ARCHITECTURE.md` | **Binding** system design and implementation log (§ 14) | 📄 Source of truth for technical changes |
| `docs/system/REPO-MAP.md` | This file | 📄 |
| `docs/system/CONVENTIONS.md` | Naming and file-layout format for the whole repo | 📄 How new files are named |
| **`docs/design/`** | *How it looks and for whom* | |
| `docs/design/PRODUCT.md` | Audience, purpose, constraints, tone | 📄 |
| `docs/design/DESIGN.md` | Design system source of truth | 🌐 via `tokens.css` |
| `docs/design/HUMAN-DESIGN-PRINCIPLES.md` | Evidence-graded design principles from checked research; rejected claims listed | 📄 Read with the anti-pattern list |
| `docs/design/AI-PATTERNS-TO-AVOID.md` | Anti-AI-look checklist with severities and a self-audit of the site | 📄 Checked on every UI change |
| `docs/design/DESIGN-REFERENCES.md` | Inspiration traits, **without names or addresses** | 📄 Must never name sources |
| **`docs/ai/`** | *AI tooling* | |
| `docs/ai/SKILLS.md` | Installed skills/plugins and their role per step | 📄 |
| `docs/ai/MODEL-HANDOFF.md` | For the next AI model or developer: state of the site, how it works, traps, decisions, open tasks | 📄 Update when one of them changes |
| `docs/ai/audit-2026-12-29/` | The full check of 2026-12-29: `README.md` (index, status), `CODE.md`, `DESIGN.md`, `COPY.md`, `DOCS.md`, `INFRASTRUCTURE.md`, `SOURCES.md` | 📄 |
| **`docs/guide/`** | *Turkish guides for beginners* | |
| `docs/guide/BASLANGIC-REHBERI.md` | Start guide: concepts, setup, adding content, troubleshooting | 📄 |
| `docs/guide/TEST-RAPORU.md` | Latest test results in plain Turkish: checks, routes, Lighthouse scores vs targets, open items | 📄 Update after each test round |
| `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md` | Phase 2 server needs and decisions K1–K10 (Turkish); archive when decided | 📄 Open task guide |
| `docs/guide/DOSYA-REHBERI.md` | Plain-language guide to every file, with "touch level" | 📄 Keep in step with this map |
| **`docs/archive/`** | *Historical, read-only* | |
| `docs/archive/HANDOFF.md` | Original planning conversation | 📄 |
| `docs/archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md` | Finished guide for H0 (TXT domain verification) | 📄 |
| `docs/archive/DNS-VE-YAYIN-REHBERI.md` | Finished guide for H1–H5 (Pages + Cloudflare); error table kept for troubleshooting | 📄 |

## `packages/shared/` — data contract

Used by: `frontend` (types; in API mode also the schemas), `scripts/validate-content.ts` (runtime), future `backend` (runtime).

| Path | What it is | Affects |
|---|---|---|
| `package.json` | `@turan/shared`, exports `src/index.ts`; depends on `zod` | 📦 |
| `tsconfig.json` | Strict type checking for the package | 🧪 `npm run typecheck` |
| `src/common.ts` | `slug`, `url`, `asset` building blocks | 🧪 All schemas |
| `src/projects.ts` | `project` schema + `Project` type, `projectStatus`, `spec` | 🧪 `content/projects` validation · 🌐 Home, Projects pages |
| `src/team.ts` | `teamMember` schema (no e-mail field, by design), `department` | 🧪 `content/team` · 🌐 Team page, Home · 🔒 |
| `src/history.ts` | `historyEvent` schema with `source` | 🧪 `content/history` · 🌐 History page |
| `src/sponsors.ts` | `sponsor` schema, `sponsorTier` | 🧪 `content/sponsors` · 🌐 Home, Sponsors page |
| `src/index.ts` | Re-exports everything | — |

**Changing a schema** changes what content is valid. Update `content/*.json` in the same commit, or CI fails.

## `content/` — real content

| Path | What it is | Affects |
|---|---|---|
| `projects/index.json` | Projects / aircraft (`featured: true`: also on Home) | 🌐 Home, Projects list, detail pages, sitemap · 🧪 |
| `team/index.json` | Members and alumni (no contact data) | 🌐 Team page, department captains on Home · 🧪 · 🔒 consent needed |
| `history/index.json` | Dated milestones with sources | 🌐 History page · 🧪 |
| `sponsors/index.json` | Sponsors (`tier` is stored, not shown) | 🌐 Home, Sponsors page · 🧪 |
| `README.md` | Content rules | 📄 |

Content is bundled into the site at build time. A change goes live with the next publication (a push to `main` with green checks).

## `scripts/`

Run with Node 24 directly (TypeScript type stripping, no build step).

| Path | What it is | Affects |
|---|---|---|
| `validate-content.ts` | Checks every `content/*/index.json`: valid JSON, the shared schemas, misspelled or extra fields, double ids, missing image files, missing translations | 🧪 Blocks invalid content |
| `check-budgets.ts` | Largest file size in `frontend/public/`: `images/projects/`, `images/history/` and `images/club/` 400 KB, `images/team/` and `images/sponsors/` 150 KB, `og/` 300 KB, `media/hero/` 2 MB in total | 🧪 Blocks heavy media |
| `generate-sitemap.ts` | Writes `dist/sitemap.xml` + `dist/robots.txt` for the pages that `prerender.ts` wrote; address from `SITE_URL` in `app/links.ts` | 📦 🌐 Search engines |
| `prerender.ts` | After build: renders every public page (list: `pages()` in `entry-server.tsx`) to `dist/<path>/index.html`, and the not-found page to `dist/404.html`, with `frontend/dist-ssr/entry-server.js`; adds the main CSS, each page's CSS/JS chunk, title, description, canonical, hreflang and share tags. A page that crashes stops the build | 📦 🌐 Speed, SEO |
| `check-dist.ts` | Checks the finished build: addresses, titles, descriptions, language links, share tags, images, links, design bans, sizes, no panel code (marker `member-panel`) | 🧪 Blocks a broken build |
| `check-browser.ts` | Opens the build in the installed Chrome or Firefox and tests it like a visitor: every page with axe-core, layout, menu, language, theme, keyboard. `-- --shots` saves screenshots in `.cache/shots/` | 🧪 Runs in CI; on your computer by hand, after a build |
| `tsconfig.json` | Strict type checking for these scripts | 🧪 `npm run typecheck` |

## `frontend/` — the site

### Config

| Path | What it is | Affects |
|---|---|---|
| `package.json` | Deps (React, Router, i18next, TanStack Query, Fontsource, Zod); scripts: `build` = vite build → SSR build (`dist-ssr/`) → prerender → sitemap; `preview` shows the finished build | 📦 🧪 |
| `vite.config.ts` | React plugin, `base: '/'`, `build.manifest` (read by `prerender.ts`) | 📦 URLs of all assets |
| `tsconfig*.json` | TypeScript settings for app and tooling | 🧪 |
| `.env.example`, `.env.production` | `VITE_DATA_MODE`, `VITE_API_URL`, `VITE_ENABLE_PANEL` (phase 1 values, no secrets) | 📦 Data mode and whether the panel is built |
| `index.html` | HTML shell: icons, `theme-color`, the script that applies the stored theme before the first paint. `prerender.ts` writes language, title, description and share tags per page | 🌐 First paint |
| `.gitignore` | Local ignores | — |

### `public/` — copied to the site as is

| Path | What it is | Affects |
|---|---|---|
| `CNAME` | `preview.turanteam.tr`. A workflow publishes the site, so GitHub takes the address from Settings → Pages and not from this file; `check:dist` uses it as the address that every page must have | 🧪 Must match `SITE_URL` in `app/links.ts` |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Site icon for browser tabs, older browsers and iPhone home screens | 🌐 |
| `brand/` | Logos: `turan-dark.svg` (light theme), `turan-light.svg` (dark theme) | 🌐 Header |
| `turanicon.svg`, `turkishflag.svg` | Brand mark and flag; not used on the site yet | — |
| `og/home.jpg` | Share picture of every page (1200×630) | 🌐 Link previews in chats and social media · 🧪 300 KB |
| `media/hero/` | Hero video and poster | 🌐 · 🧪 2 MB budget |
| `images/{projects,team,history}/` | Content photos, referenced as `/images/...` from JSON | 🌐 · 🧪 size limits |
| `images/club/` | Photos of the workshop and the whole team (H48, none yet) | 🌐 Home, Team · 🧪 size limit |
| `images/sponsors/` | Sponsor logos | 🌐 · 🧪 size limit |

### `src/`

| Path | What it is | Affects |
|---|---|---|
| `main.tsx` | Entry: brings the address into one form (`/team` → `/team/`), loads the page's code and data, then hydrates the prerendered HTML (`404.html` is rendered again for the real address); loads `global.css` | 🌐 Everything |
| `entry-server.tsx` | Build-time only: `pages()` lists every public page, `render()` turns one URL into HTML for `scripts/prerender.ts` (never shipped) | 📦 Which pages are written |
| `vite-env.d.ts` | Types for env variables | 🧪 |
| `i18next.d.ts` | The known text keys, one line per text file; a misspelled key fails the type check | 🧪 |
| `app/App.tsx` | Providers: TanStack Query, router | 🌐 All pages |
| `app/router.tsx` | Routes for `/` (TR) and `/en/` (EN); Home eager, others lazy; `loadPage()`; panel routes go here in phase 2, with the marker `member-panel` | 🌐 Which URLs exist · 📦 chunks |
| `app/paths.ts` | `useLang`, `localizedPath`, `switchLanguagePath` | 🌐 Every internal link, hreflang |
| `app/Layout.tsx` + `.module.css` | Skip link, header, nav, language and theme switches, footer (club, Instagram, Git, Planka); scroll position and focus after a page change | 🌐 Every page |
| `app/RouteError.*` | Message inside the page frame when a page crashes or its file is gone; tries one reload by itself first | 🌐 Every page |
| `pages/*.tsx` + `.module.css` | Home, Projects, ProjectDetail, Team, History, Sponsors, NotFound | 🌐 One route each |
| `components/Container.*` | Centred, capped layout container | 🌐 Width on all pages |
| `components/QueryState.tsx` | Loading / error / empty states | 🌐 All list pages |
| `components/Logo.*` | Club wordmark; swaps black/white file per theme | 🌐 Header |
| `components/ThemeToggle.*` | Light/dark switch, remembers the choice | 🌐 Header, all pages |
| `app/links.ts` | `SITE_URL` (the site's own address) and the external addresses (Instagram, git.turanteam.tr, planka.turanteam.tr) | 🌐 Footer, Home, Sponsors; canonical, share tags, sitemap |
| `components/ArrowText.*` | Link text with a drawn arrow: right, left, up, out | 🌐 All pages |
| `components/Person.*` | One member: photo, name, role | 🌐 Team, Home |
| `components/Specs.*` | Facts of a project (`specs`) | 🌐 Home, project pages |
| `components/SponsorLogo.*` | One sponsor: logo on the light or dark ground it was drawn for (`logoGround`), name under it | 🌐 Home, Sponsors |
| `components/SectionIndex.*` | "On this page" list in the left margin on screens ≥ 105rem; marks the current section, hidden over the hero | 🌐 Home |
| `components/MarginLinks.*` | Right-margin twin of SectionIndex: Instagram, sponsor page, back to top (screens ≥ 105rem) | 🌐 Home |
| `components/LangToggle.*` | TR/EN switch with sliding thumb | 🌐 Header |
| `components/Slot.*` | Temporary grey frame ("Fotoğraf yakında", "Video yakında") marking where a photo or video goes; removed as content arrives | 🌐 Home, Team (temporary) |
| `lib/data/types.ts` | `DataSource` interface | 🧪 Both adapters must match |
| `lib/data/static.ts` | Phase 1: content JSON bundled at build; fills in the defaults of the schemas, sorts, leaves out `published: false` | 🌐 📦 |
| `lib/data/api.ts` | Phase 2: fetch + Zod (lazy-loaded) | 🌐 in API mode only |
| `lib/data/index.ts` | Picks the adapter from `VITE_DATA_MODE` | 🌐 📦 |
| `lib/data/hooks.ts` | `useProjects`, `useProject`, `useTeam`, `useHistory`, `useSponsors`; `prefetchLists` fills the cache before prerendering and hydration | 🌐 All data on pages |
| `lib/data/departments.ts` | The five departments in the order of the site | 🌐 Home, Team |
| `lib/i18n/index.ts` | i18next setup; languages `tr` (default), `en`; `addTexts()` adds the texts of a page | 🌐 |
| `lib/i18n/useT.ts` | `useT()` reads `common.json`, `useT('team')` reads `team.json`, in the language of the address | 🌐 Every visible string |
| `lib/i18n/locales/{tr,en}/*.json` | All texts: `common.json` (menu, footer, shared words) and one file per page: `home`, `projects`, `team`, `history`, `sponsors` | 🌐 Every visible string, page titles and descriptions |
| `lib/i18n/useLocalized.ts` | Picks `…Tr` / `…En` content fields | 🌐 Content language |
| `lib/seo/useDocumentMeta.ts` | Title, lang, description, canonical, hreflang, share tags, `noindex` | 🌐 Search and sharing |
| `lib/reloadOnce.ts` | Reloads the page once when its code is missing after an update | 🌐 All pages |
| `lib/useScrollSpy.ts` | Which section the visitor is reading | 🌐 Home (left list), Team (strip) |
| `lib/useShownAfter.ts` | Shows the margin lists only after the hero | 🌐 Home |
| `styles/tokens.css` | **All** colours, fonts, sizes, spacing, motion (light + dark) | 🌐 The whole look |
| `styles/reset.css` | Reset, `overflow-x: clip`, reduced-motion fallback | 🌐 |
| `styles/global.css` | Font imports (Latin + Latin Extended), base typography, focus ring | 🌐 📦 font files |

## `backend/` — phase 2

| Path | What it is | Affects |
|---|---|---|
| `README.md` | Placeholder. Not a workspace yet | 📄 |

## Local only (not in git)

| Path | What it is |
|---|---|
| `node_modules/` | Installed packages (`npm install`) |
| `frontend/dist/` | Build output (`npm run build`) |
| `frontend/dist-ssr/` | Temporary build output that `prerender.ts` uses |
| `.lighthouseci/` | Local Lighthouse reports |
| `.cache/` | Browser profiles and screenshots of `npm run check:browser` |
| `INSPIRATION.md` | Source list for the design references |
| `docs/guide/roller/` | Briefs for the team roles, kept local |
| `*.pdf` | Internal club documents |

---

## Common changes: what to touch

| I want to… | Edit | Then |
|---|---|---|
| Add a project | `content/projects/index.json` + photo in `public/images/projects/` (`featured: true`: also on Home) | `npm run check`, push |
| Change a colour | `styles/tokens.css` (and record it in `docs/design/DESIGN.md`) | Check contrast in light and dark |
| Change UI text | The file of the page in `lib/i18n/locales/tr/` and `en/`; menu, footer and shared words in `common.json` | Both languages, always |
| Add a page | The page file in `pages/`, route in `app/router.tsx`, line in `pages()` in `entry-server.tsx`, `NAV` in `app/Layout.tsx` + `nav` in both `common.json`, a text file in `lib/i18n/locales/tr/` and `en/` + a line in `i18next.d.ts` | Log in ARCHITECTURE § 14, update this map |
| Add a content field | `packages/shared/src/*.ts` → its default in `lib/data/static.ts` → `content/*/index.json` → the page → the field table in `README.md` | CI validates the content |
| Change the domain | `public/CNAME` and `SITE_URL` in `app/links.ts` (`check:dist` compares them), Cloudflare (H3), GitHub → Settings → Pages | Publish again |
