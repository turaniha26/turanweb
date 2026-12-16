# Repository Map

Every tracked path, what it is, and what it affects when changed. Plain Turkish version for beginners: `docs/guide/DOSYA-REHBERI.md`. Keep this file updated when files are added, moved or removed (Claude does this as part of logging in `docs/system/ARCHITECTURE.md` § 14).

Legend for **Affects**: 🌐 the live site · 🧪 CI result · 📦 the build output · 📄 docs only · 🔒 security / privacy

---

## Root

| Path | What it is | Affects when changed |
|---|---|---|
| `package.json` | npm workspaces (`frontend`, `packages/*`), Node `>=24`, root scripts `dev`, `build`, `lint`, `typecheck`, `validate:content`, `check:budgets`, `check` | 🧪 📦 Every command and CI step |
| `package-lock.json` | Exact dependency versions | 🧪 📦 `npm ci` in CI; commit it with every dependency change |
| `.nvmrc` | Node 24 | 🧪 CI uses this version |
| `design/README.md`, `scripts/README.md`, `frontend/README.md`, `packages/shared/README.md` | Short folder introductions | 📄 |
| `.gitignore` | Ignores `node_modules`, `dist`, `.env*` (except the examples), `INSPIRATION.md`, `.lighthouseci/` | 🔒 What can leak into the public repo |
| `lighthouserc.json` | Lighthouse CI: 3 runs; accessibility ≥ 0.95 blocking; performance ≥ 0.90 warning; Chrome flags | 🧪 CI pass/fail |
| `README.md` | Front door, in Turkish: 🧭 one-click upload/edit links to the work branch, coloured folder map, content examples, rules; developer section collapsed. Root, so GitHub shows it | 📄 Links break if folders move |
| `CLAUDE.md` | Rules for Claude in this repo (branch, stack, design, tools). Must stay at the root: Claude Code reads it there | 📄 How AI-assisted work behaves |
| `INSPIRATION.md` | Local only, gitignored: the source list | 🔒 Never commit |

## `.github/workflows/`

| Path | What it is | Affects |
|---|---|---|
| `ci.yml` | On every push/PR: `npm ci` → lint → typecheck → content validation → media budget → build → panel-leak check → Lighthouse | 🧪 Red/green on every commit |
| `deploy-pages.yml` | On every push to `main` (and manual): validate → budget → build with phase 1 env → upload `frontend/dist` → deploy to GitHub Pages | 🌐 What `preview.turanteam.tr` serves |

## `docs/` — all documentation, grouped by purpose

Start at `docs/README.md`. Naming rules: `docs/system/CONVENTIONS.md`.

| Path | What it is | Affects |
|---|---|---|
| `docs/README.md` | Index: which document to read for what, by role | 📄 |
| **`docs/project/`** | *Planning and people* | |
| `docs/project/ROADMAP.md` | Week-by-week plan, integration points, done criteria | 📄 |
| `docs/project/RESEARCH-SCHOOL-AND-TEAM.md` | Public facts about the school and team with sources and reliability | 📄 Input for H11/H12 copy |
| `docs/project/HUMAN-TASKS.md` | Tasks only people can do (H1…H46) | 📄 |
| `docs/project/GEREKEN-GORSELLER.md` | Every photo, video and logo the site still needs, with ratio, folder and file name (Turkish) | 📄 |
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

Used by: `frontend` (types only), `scripts/validate-content.ts` (runtime), future `backend` (runtime).

| Path | What it is | Affects |
|---|---|---|
| `package.json` | `@turan/shared`, exports `src/index.ts`; depends on `zod` | 📦 |
| `tsconfig.json` | Strict type checking for the package | 🧪 `npm run typecheck` |
| `src/common.ts` | `slug`, `url`, `asset`, `lang` building blocks | 🧪 All schemas |
| `src/projects.ts` | `project` schema + `Project` type, `projectStatus` | 🧪 `content/projects` validation · 🌐 Projects pages |
| `src/team.ts` | `teamMember` schema (no e-mail field, by design) | 🧪 `content/team` · 🌐 Team page · 🔒 |
| `src/history.ts` | `historyEvent` schema with `source` | 🧪 `content/history` · 🌐 History page |
| `src/sponsors.ts` | `sponsor` schema, `sponsorTier` | 🧪 `content/sponsors` · 🌐 Sponsors page |
| `src/meta.ts` | `meta` (last updated, counts) | 🌐 |
| `src/index.ts` | Re-exports everything | — |

**Changing a schema** changes what content is valid. Update `content/*.json` in the same commit, or CI fails.

## `content/` — real content

| Path | What it is | Affects |
|---|---|---|
| `projects/index.json` | Projects / aircraft | 🌐 Projects list, detail pages, sitemap · 🧪 |
| `team/index.json` | Members (no contact data) | 🌐 Team page · 🧪 · 🔒 consent needed |
| `history/index.json` | Dated milestones with sources | 🌐 History page · 🧪 |
| `sponsors/index.json` | Sponsors by tier | 🌐 Sponsors page · 🧪 |
| `README.md` | Content rules | 📄 |

Content is bundled into the site at build time. A change goes live after the next deploy.

## `scripts/`

Run with Node 24 directly (TypeScript type stripping, no build step).

| Path | What it is | Affects |
|---|---|---|
| `validate-content.ts` | Parses every `content/*/index.json` with the shared schemas | 🧪 Blocks invalid content |
| `check-budgets.ts` | Fails if `frontend/public/media/hero/` > 2 MB | 🧪 Blocks a heavy hero |
| `generate-sitemap.ts` | Writes `dist/sitemap.xml` + `dist/robots.txt` after build (routes + project slugs, TR/EN); `SITE_URL` env overrides the base | 📦 🌐 Search engines |
| `prerender.ts` | After build: renders every public page (TR + EN) to `dist/<path>/index.html` with `frontend/dist-ssr/entry-server.js`; adds each page's CSS/JS chunk, title, description, canonical and hreflang | 📦 🌐 Speed, SEO |

## `frontend/` — the site

### Config

| Path | What it is | Affects |
|---|---|---|
| `package.json` | Deps (React, Router, i18next, TanStack Query, Fontsource); scripts: `build` = typecheck → vite build → 404 copy → sitemap | 📦 🧪 |
| `vite.config.ts` | React plugin, `base: '/'`, `__BUILD_TIME__` | 📦 URLs of all assets |
| `tsconfig*.json` | TypeScript settings for app and tooling | 🧪 |
| `.oxlintrc.json` | Linter rules | 🧪 |
| `.env.example`, `.env.production` | `VITE_DATA_MODE`, `VITE_API_URL`, `VITE_ENABLE_PANEL` (phase 1 values, no secrets) | 📦 Data mode and whether the panel is built |
| `index.html` | HTML shell: `lang="tr"`, title, static description | 🌐 First paint, crawlers without JS |
| `.gitignore` | Local ignores | — |

### `public/` — copied to the site as is

| Path | What it is | Affects |
|---|---|---|
| `CNAME` | `preview.turanteam.tr` | 🌐 The Pages domain; a wrong value takes the site offline |
| `favicon.svg` | Temporary icon (to be replaced from `brand/`) | 🌐 |
| `brand/` | Logo files | 🌐 |
| `media/hero/` | Hero video and poster | 🌐 · 🧪 2 MB budget |
| `images/{projects,team,history}/` | Content photos, referenced as `/images/...` from JSON | 🌐 |
| `images/sponsors/` | Sponsor logos | 🌐 |

### `src/`

| Path | What it is | Affects |
|---|---|---|
| `main.tsx` | Entry: hydrates prerendered HTML (or renders the empty 404 shell), loads `global.css` | 🌐 Everything |
| `entry-server.tsx` | Build-time only: renders one URL to HTML for `scripts/prerender.ts` (never shipped) | 📦 Build |
| `vite-env.d.ts` | Types for env variables and `__BUILD_TIME__` | 🧪 |
| `app/App.tsx` | Providers: TanStack Query, i18n, router; `prepareHydration()` sets the language and loads the lazy page before hydrating | 🌐 All pages |
| `app/router.tsx` | Routes for `/` (TR) and `/en` (EN); Home eager, others lazy; panel routes go here in phase 2 | 🌐 Which URLs exist · 📦 chunks |
| `app/paths.ts` | `useLang`, `localizedPath`, `switchLanguagePath` | 🌐 Every internal link, hreflang |
| `app/Layout.tsx` + `.module.css` | Skip link, header, nav, language switch, footer (school + Instagram) | 🌐 Every page |
| `pages/*.tsx` | Home, Projects, ProjectDetail, Team, History, Sponsors, NotFound | 🌐 One route each |
| `components/Container.*` | Centred, capped layout container | 🌐 Width on all pages |
| `components/QueryState.tsx` | Loading / error / empty states | 🌐 All list pages |
| `components/Logo.*` | Club wordmark; swaps black/white file per theme | 🌐 Header |
| `components/ThemeToggle.*` | Light/dark switch, remembers the choice | 🌐 Header, all pages |
| `lib/i18n/useBi.ts` | Inline TR/EN text for temporary layout labels | 🌐 Home + page plans (temporary) |
| `app/links.ts` | External addresses (Instagram, git.turanteam.tr, planka.turanteam.tr) | 🌐 Footer, Home |
| `components/FlightPath.*` | Faint dashed route + plane that follows it on scroll (home background) | 🌐 Home |
| `components/SectionIndex.*` | "On this page" list in the left margin on screens ≥ 100rem; marks the current section, hidden over the hero | 🌐 Home |
| `components/MarginLinks.*` | Right-margin twin of SectionIndex: Instagram, Sponsor ol, Başa dön (screens ≥ 100rem) | 🌐 Home |
| `experiments/TeamAssembly.*` | **Experiment, removable:** department parts assemble into a UAV on scroll (Home team section) | 🌐 Home |
| `experiments/HangarDoor.*` | **Experiment, removable:** roller hangar door over the team photo, opens on scroll | 🌐 Team |
| `experiments/BlueprintDraw.*` | **Experiment, removable:** UAV drawing draws itself on scroll | 🌐 Projects |
| `experiments/Takeoff.*` | **Experiment, removable:** runway take-off on scroll | 🌐 History |
| `experiments/useScrollProgress.ts` | Scroll progress helper for the experiments | 🌐 |
| `components/LangToggle.*` | TR/EN switch with sliding thumb | 🌐 Header |
| `components/PagePlan.*` | Temporary "page plan" block of Slot boxes | 🌐 Inner pages (temporary) |
| `components/Slot.*` | Temporary labelled box (VİDEO / GÖRSEL / METİN) marking where content goes; removed as content arrives | 🌐 Home (temporary) |
| `features/` | (empty) Hero, project grid, team strip, … from week 2 | 🌐 |
| `lib/data/types.ts` | `DataSource` interface | 🧪 Both adapters must match |
| `lib/data/static.ts` | Phase 1: content JSON bundled at build | 🌐 📦 |
| `lib/data/api.ts` | Phase 2: fetch + Zod (lazy-loaded) | 🌐 in API mode only |
| `lib/data/index.ts` | Picks the adapter from `VITE_DATA_MODE` | 🌐 📦 |
| `lib/data/hooks.ts` | `useProjects`, `useProject`, `useTeam`, `useHistory`, `useSponsors` | 🌐 All data on pages |
| `lib/i18n/index.ts` | i18next setup; languages `tr` (default), `en` | 🌐 |
| `lib/i18n/locales/{tr,en}/common.json` | All UI text and the meta description | 🌐 Every visible string |
| `lib/i18n/useLocalized.ts` | Picks `…Tr` / `…En` content fields | 🌐 Content language |
| `lib/seo/useDocumentMeta.ts` | Title, lang, description, canonical, hreflang; `SITE_URL` | 🌐 Search and sharing |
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
| `.lighthouseci/` | Local Lighthouse reports |
| `INSPIRATION.md` | Source list for the design references |

---

## Common changes: what to touch

| I want to… | Edit | Then |
|---|---|---|
| Add a project | `content/projects/index.json` + photo in `public/images/projects/` | `npm run check`, push, deploy |
| Change a colour | `styles/tokens.css` (and record it in `docs/design/DESIGN.md`) | Check contrast in light and dark |
| Change UI text | `lib/i18n/locales/tr/common.json` and `en/common.json` | Both languages, always |
| Add a page | `pages/NewPage.tsx`, route in `app/router.tsx`, nav key in `Layout.tsx` + locales, path in `scripts/generate-sitemap.ts` and `PAGES` in `scripts/prerender.ts` | Log in ARCHITECTURE § 14, update this map |
| Add a content field | `packages/shared/src/*.ts` → `content/*.json` → the page | CI validates both |
| Change the domain | `public/CNAME`, `SITE_URL` in `useDocumentMeta.ts` and `generate-sitemap.ts`, Cloudflare (H3) | Redeploy |
