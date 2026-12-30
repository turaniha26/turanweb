# Turan Havacılık ve Bilişim Kulübü — System Architecture

Source: `docs/archive/HANDOFF.md` (planning conversation, 5 Dec 2026). This file turns that conversation into the system's binding structure. Explanations are in Turkish elsewhere; code, file names and commit messages are in English.

Status (2026-12-30): phase 1 is online at <https://preview.turanteam.tr>: 22 prerendered pages (TR + EN) with the design, six projects, three sponsors and the page texts. Every push to `main` is checked and then published (§ 9). Still missing: team members and their photos (H10), history (H11), the hero video (H13) and more pictures (H48). Phase 2 is on hold (H23). Details: § 14.

---

## 1. Product

| Part | Phase | What |
|---|---|---|
| Public site | 1 (weeks 1–4) | Home, Projects, Project detail, Team, History, Sponsors. TR + EN. |
| Member panel | 2 (weeks 5–7) | Invite-only login, agenda / calendar (.ics), read-only task board from Planka. |

Owner: Turan Havacılık ve Bilişim Kulübü (Turan Aviation and Informatics Club, short name Turan İHA) of Hacı Şöhret Demiröz Science High School. Domain: `turanteam.tr`.

Acceptance criterion: the site must not look AI-made. This is a requirement, not a preference (§ 7).

---

## 2. Binding decisions

Change one only with a written reason and the team's approval.

| # | Area | Decision |
|---|---|---|
| 1 | Frontend | Vite + React + TypeScript (static build) |
| 2 | Routing | React Router |
| 3 | i18n | react-i18next, namespace per page |
| 4 | Server state | TanStack Query |
| 5 | Forms | react-hook-form + Zod |
| 6 | Styling | CSS Modules + design tokens. **No UI library** (no shadcn / MUI / AntD) |
| 7 | Backend | Node 24 + Express 5 + TypeScript |
| 8 | DB | Prisma + PostgreSQL, in its own container (not shared with Planka) |
| 9 | Auth | Server-side sessions + httpOnly cookie. No JWT |
| 10 | Invites | Single-use token link, no SMTP |
| 11 | Tasks | Planka is the single source of truth. Read-only + deep links, no sync |
| 12 | Repo | Monorepo with npm workspaces |
| 13 | Contract | Zod schemas in `packages/shared` are the executable API contract |
| 14 | Hero | Phase 1: pre-rendered video loop (WebM + MP4 + poster, < 2 MB). Real 3D (R3F) in phase 2 — open (question K10 in `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md`) |
| 15 | Scope | Phase 1 = public site only |
| 16 | Language | TypeScript everywhere, no plain JS |
| 17 | Git / CI | GitHub + GitHub Actions |

---

## 3. Repository layout (naming rules: `docs/system/CONVENTIONS.md`)

```
turanweb/
├── .github/                workflows/ci.yml (checks and publishing), dependabot.yml
├── frontend/               Vite + React + TS
│   ├── index.html          HTML shell with the theme script
│   ├── src/
│   │   ├── main.tsx        start in the browser
│   │   ├── entry-server.tsx   start of the prerendering, list of all pages
│   │   ├── app/            App (providers), router, Layout, RouteError, paths, links
│   │   ├── pages/          Home, Projects, ProjectDetail, Team, History, Sponsors, NotFound
│   │   ├── components/     ArrowText, Container, LangToggle, Logo, MarginLinks, Person, QueryState,
│   │   │                   SectionIndex, Slot, Specs, SponsorLogo, ThemeToggle
│   │   ├── lib/
│   │   │   ├── data/       index.ts (mode switch), static.ts, api.ts, hooks.ts, types.ts, departments.ts
│   │   │   ├── i18n/       index.ts (setup), useT.ts, useLocalized.ts, locales/{tr,en}/*.json (one per page + common)
│   │   │   ├── seo/        useDocumentMeta.ts
│   │   │   └── …           reloadOnce.ts, useScrollSpy.ts, useShownAfter.ts
│   │   └── styles/         tokens.css, reset.css, global.css
│   └── public/             CNAME, icons, brand/, images/, media/hero/, og/home.jpg
├── backend/                Express 5 + Prisma (phase 2; only a README in phase 1)
├── packages/shared/        Zod schemas + inferred types
│   └── src/{common,projects,team,history,sponsors,index}.ts
├── content/                real content as JSON, validated in CI
│   └── {projects,team,history,sponsors}/index.json
├── scripts/                validate-content, check-budgets, prerender, generate-sitemap, check-dist, check-browser
├── docs/                   README.md (index), guide/, project/, system/, design/, ai/, archive/
├── design/                 design source files, archived experiments (not shipped)
├── CLAUDE.md, AGENTS.md, README.md
└── package.json            "workspaces": ["frontend", "packages/*"]
```

Planned for phase 2, not there yet: the workspace `backend` with `src/{routes,services,middleware,lib}/` and `prisma/{schema.prisma,migrations/,seed.ts}`, the schemas `agenda` and `auth` in `packages/shared`, and the member panel in a new folder `frontend/src/features/panel/`.

Dependency rule: `frontend` and `backend` depend on `packages/shared`. Neither depends on the other. `content/` depends on nothing and is validated by `shared`.

---

## 4. Runtime layers

```
Browser
  ├─ Phase 1 (GitHub Pages):  prerendered HTML → React takes over (hydration) → content/*.json (bundled at build time)
  └─ Phase 2 (VPS):           React → nginx → /api → Express → Prisma → Postgres
                                                     └─ Planka API (read-only, 60 s cache)
```

### 4.1 Data layer: one interface, two modes

The most important architectural decision. Components never know which mode they run in.

```ts
// frontend/src/lib/data/index.ts (shortened: the API adapter and Zod are loaded only in API mode)
export const data: DataSource =
  import.meta.env.VITE_DATA_MODE === 'api' ? apiAdapter : staticAdapter;

// both adapters implement:
interface DataSource {
  projects(): Promise<Project[]>;
  project(slug: string): Promise<Project | null>; // null: no such project
  team(): Promise<TeamMember[]>;
  history(): Promise<HistoryEvent[]>;
  sponsors(): Promise<Sponsor[]>;
}
```

- Both adapters return the shared types. API responses are parsed by Zod at runtime; static content is parsed by the same schemas in CI, and `static.ts` fills in their default values, so the browser does not download Zod in phase 1.
- Pages call them through TanStack Query hooks (`useProjects()`, …), so caching and loading states are identical in both modes.
- Moving from Pages to the VPS is an environment-variable change, not a rewrite.
  - **Note 2026-12-30:** since prerendering, two things come on top. The build asks the data source for every page, so in API mode it needs a running backend and its full address (with an empty `VITE_API_URL` the prerendering fails). A change made in the panel reaches the finished HTML only with the next build. How and when the site is built again has to be decided before the move.

### 4.2 Environment variables

| Variable | Phase 1 (Pages) | Phase 2 (VPS) |
|---|---|---|
| `VITE_DATA_MODE` | `static` | `api` |
| `VITE_API_URL` | empty | empty (same origin, nginx proxies `/api`); the prerendering needs the full address, see § 4.1 |
| `VITE_ENABLE_PANEL` | `false` | `true` |

When `VITE_ENABLE_PANEL=false`, panel routes are not in the bundle: lazy import behind the flag, removed as dead code at build time. The root element of the panel must carry `data-app="member-panel"`: `npm run check:dist` fails when this text is in the build. That check has to change when the panel goes live.

---

## 5. Data model

Each text field exists as `…Tr` / `…En` (`titleTr`, `titleEn`; in the database `title_tr`, `title_en`); there is no translations table. Full Prisma schema: `docs/archive/HANDOFF.md` § 5.

| Model | Key fields | Phase |
|---|---|---|
| `Project` | slug, title/summary/body TR+EN, year, status (`concept`, `prototype`, `flight-tested`), specs[] {label, value TR+EN}, tags[], links {youtube, github, pdf}, coverImage, coverAlt TR+EN, featured (also on Home), sort, published; plankaBoardId in phase 2 | 1 (as JSON) |
| `TeamMember` | slug, name, role TR+EN, bio TR+EN, photoUrl, links {linkedin, github}, department (`mechanical`, `electronics`, `software`, `design`, `pr`), lead, graduationYear, sort, active (`false`: alumni) | 1 |
| `HistoryEvent` | id, date (a day, a month or a year), title/body TR+EN, imageUrl, imageAlt TR+EN, source, sort | 1 |
| `Sponsor` | id, name, logoUrl, logoGround (`light`, `dark`), url, tier (`platinum`, `gold`, `silver`, `supporter`), sort | 1 |
| `User` | email, passwordHash (argon2id), name, role (`ADMIN`, `LEAD`, `MEMBER`; advisor and alumni are planned too, the list is confirmed in H36), plankaUserId | 2 |
| `Session` | id (256-bit random, in cookie), userId, expiresAt, userAgent, ip | 2 |
| `Invite` | email, tokenHash (never the token), role, expiresAt, usedAt, createdBy | 2 |
| `TaskListMap` | plankaListId → status (`todo`, `doing`, `review`, `done`) + labels | 2 |

There is deliberately no `Task` table: tasks live in Planka.

In phase 1 the same shapes live as JSON files in `content/`. CI parses every file with the `shared` schema and fails the build on a mismatch. The check is strict: misspelled and extra fields, double ids, missing image files and missing translations are errors too.

---

## 6. API contract (phase 2)

| Group | Endpoints |
|---|---|
| Public | `GET /api/projects`, `/api/projects/:slug`, `/api/team`, `/api/history`, `/api/sponsors`, `/api/meta` |
| Auth | `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST /api/auth/accept-invite` |
| Panel | `GET /api/agenda?from=&to=`, `GET /api/tasks?boardId=` (Planka, 60 s cache), `GET /api/agenda.ics` |
| Admin | `POST /api/admin/invites` (link shown once), `DELETE /api/admin/invites/:id`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/role` |

Note 2026-12-30: the site does not use `/api/meta` any more (`meta()` and the build time were removed). Decide in phase 2 whether the endpoint is still needed.

Security:
- argon2id password hashes.
- `helmet` headers.
- Rate limits: login 5 per minute per IP, invites 20 per hour per user.
- Cookie: `httpOnly`, `secure`, `sameSite=lax`, `path=/`.
- CSRF: `sameSite=lax` plus an Origin check.
- Invite tokens are stored hashed.
- Every request body is parsed with Zod; every response is typed from `shared`.

---

## 7. Design system and anti-slop rules

1. **Decisions first.** `docs/design/PRODUCT.md` (audience, purpose, constraints) and `docs/design/DESIGN.md` (type scale, color roles, spacing rhythm, motion rules, bans) are written before the hero. They are the source for every visual decision; if a decision is missing, add it there and do not invent it in code.
2. **Three facts rule.** Every page carries at least 3 verifiable facts (date, measurement, competition result, flight time). Every image is the team's own or has a documented license. No number is published without a source.
3. **Missing content** is marked `TODO(content): …`, never invented.
4. **Banned:**
   - purple or indigo gradients, gradient text;
   - rounded-plus-shadow on everything;
   - a centered hero with three icon cards;
   - Inter on its own;
   - decorative 01/02/03 numbering;
   - stock photos, invented stats, empty marketing phrases.
5. **Fonts:** interim since 2026-12-10: Archivo (display) + IBM Plex Sans (body) + IBM Plex Mono (figures only); final choice H29. (Earlier proposal Space Grotesk + JetBrains Mono was dropped as an AI-default stack.)  Every candidate must pass the Turkish glyph test `Iğdır Şişli Öğün İstanbul ıığşçöü`.
6. **Hero video:**
   - `hero.webm` (VP9) + `hero.mp4` (H.264) + `hero-poster.avif`, < 2 MB in total;
   - `muted playsinline loop preload="metadata"`;
   - poster only under `prefers-reduced-motion` and on mobile.
7. **Interaction ideas** from `docs/design/DESIGN-REFERENCES.md` (boot-log intro, mission-control tone) are allowed only as one signature moment, short, skippable and off under reduced motion.
8. **Widths** to verify: the list in `docs/design/DESIGN.md` § "Space and layout" (320 to 2560 px). `npm run check:browser` tests them.

---

## 8. Hosting and deployment

| | Phase 1 | Phase 2 |
|---|---|---|
| Host | GitHub Pages | VPS (4 GB RAM, 2 vCPU, nginx, Docker) |
| URL | `preview.turanteam.tr` (CNAME → GitHub Pages) | `turanteam.tr`; `preview.` stays as staging |
| Base path | `/` (thanks to the subdomain) | `/` |
| Serves | static site | static site + `/api` proxy + Postgres + backend containers |

Pages specifics:
- `dist/404.html` is a page of its own ("Sayfa bulunamadı", `noindex`), written by `scripts/prerender.ts`. Pages sends it for every unknown address, and `main.tsx` renders it again for that address.
- Every address ends with `/` (`/team/`), because Pages redirects `/team` to `/team/`.
- `public/CNAME` holds the subdomain. A workflow publishes the site, so GitHub takes the address from Settings → Pages; `check:dist` compares the file with `SITE_URL` in `frontend/src/app/links.ts`.
- No custom headers on Pages; CSP and security headers live in nginx in phase 2. They must allow the theme script in `frontend/index.html` and the CSS that `scripts/prerender.ts` writes into every page.
- Videos are hosted on YouTube (Pages has a 1 GB size limit).

Free Pages requires a **public** repo. Therefore nothing personal goes in `content/` (no member e-mails, no invite data), `.env*` is gitignored (except `.env.example` and `frontend/.env.production`, which hold no secrets) and secret scanning is on (note 2026-12-30: nobody recorded switching it on; R1 checks it in the repository settings).

VPS cut-over:
- DNS apex → VPS.
- Set `VITE_DATA_MODE=api` and `VITE_ENABLE_PANEL=true`.
- `docker compose up` for backend + Postgres.
- nginx (or Caddy, question K2 in `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md`): proxy `/api`; for the pages `try_files $uri $uri/index.html =404;` with `error_page 404 /404.html;`. Never fall back to `/index.html`: since prerendering that file is the finished Home page.
- Add an SSH deploy step to the workflow.
- Nightly `pg_dump`.

---

## 9. CI and quality gates

`ci.yml` ("Check and publish") runs on every push to a branch, every PR and by hand (`workflow_dispatch`). The branches of Dependabot are checked through their PRs. It has two jobs (since 2026-12-30; before, a second workflow published without waiting for the checks).

Job `check`:

1. `npm ci`
2. `npm run check`, the same command as on your computer:
   - lint (oxlint) for the whole repo, and typecheck of `packages/shared`, `scripts` and `frontend`
   - `content/**` against the `shared` Zod schemas
   - media sizes (`check:budgets`): hero media < 2 MB in total, a limit for every photo and logo
   - `npm run build`
   - the finished pages (`check:dist`): addresses, links, images, titles, descriptions, language links, share tags, the design bans that a program can read (gradients, blur, gradient text, `transition: all`, marketing words, emoji), no panel code, and sizes after gzip: main JS 140 KB, all JS 155 KB, all CSS 12 KB, largest page 20 KB
3. `npm run check:browser` in Chrome: every page with axe-core, layout, menu, language, theme, keyboard
4. Only on `main`: pack the site
5. Lighthouse on `/`, `/team/`, `/projects/`, `/en/`: accessibility ≥ 95 blocking; performance, best practices and SEO ≥ 90 are warnings

Job `publish`: only on `main`, and only when `check` is green. It puts the packed site on GitHub Pages. After a failed check the old site stays online.

Not automatic: the rest of the anti-slop list (`sloplint` by hand), the three facts rule (H19), real phones, Safari. There are no unit tests.

`main` is the release branch (H21, 2026-12-10): it publishes the preview, and in phase 2 the live site too, unless the team decides otherwise.

---

## 10. Decisions answered (5 Dec 2026)

| # | Question | Answer |
|---|---|---|
| 1 | Repo | `turaniha26/turanweb`, **public** |
| 2 | Subdomain | `preview.turanteam.tr` approved (`frontend/public/CNAME`) |
| 3 | DNS | Managed in **Cloudflare**. Add `CNAME preview → turaniha26.github.io`, **DNS only** (grey cloud) until Pages issues the certificate. Done 2026-12-07 |
| 4 | Planka | The team holds the API token. Board IDs and list → status mapping are collected in phase 2; the token goes only in VPS env, never in the repo |
| 5 | Roles R1–R4 | **Answered 2026-12-07:** R1 Özgür Kağan Üstün, R2 Muhammet Slek; **2026-12-09:** R3 Şevval Yıldız, R4 Feryal Ceylin Erten. See § 12 |
| 6 | Font | **2026-12-10:** Archivo (display) + IBM Plex Sans (body) + IBM Plex Mono (figures), interim until H29. Reason in `docs/design/DESIGN.md` |
| 7 | Hero | Pre-rendered video in phase 1, **made by the team**. The site provides the slot (§ 7, item 6) |
| 8 | Design tools | Use several, each in its own layer: see § 11 |
| 9 | Sponsors | Real sponsors exist; the team adds them to `content/sponsors/` when ready, never placeholders. **2026-12-29:** the first three are online, on Home and on the Sponsors page; written permission for the logos: H16 |

## 11. Toolchain (decision 8)

The handoff's rule stays: one tool per layer, so no two tools give direction at the same time. Several tools are used, each where it is strongest.

| Layer | Tool | Used for | Why this one |
|---|---|---|---|
| A. Direction (system) | **Impeccable** | `docs/design/PRODUCT.md`, `docs/design/DESIGN.md`, `critique`, `audit`, `polish` | The handoff's core tool. Its docs are read every session, which keeps the design stable |
| A. Direction (genre) | **design-taste + `brutalist-industrial` pack** | Type/colour system, grid, the "engineering blueprint" voice | Matches the ideology: no gradients or cards, a visible grid, one signal colour, data-first. Fits the mission-control references |
| A'. Hero art direction | **Hallmark, custom mode** | The hero and signature moment only | Builds the hero first and reviews it early. Custom mode keeps our own `docs/design/DESIGN.md` instead of dealing a theme |
| B. Gate | **Hallmark Floor + `sloplint`** | Checks every page before it is called done; CI gate in week 4 (2026-12-30: `check:dist` tests a part of the bans in CI, `sloplint` runs by hand) | Installed now; covers what Gesso would. Gesso can be added later as the CI tool |
| C. Craft | **taste-typography, taste-color, taste-motion, taste-accessibility, taste-web-performance, taste-ux-copy** | Detail work on type, contrast, motion, a11y, performance, TR/EN copy | Narrow modules that do not set direction, so they do not conflict |
| — | Superdesign | **Not used** (needs an external account; handoff marked it skip) | |
| — | Taste full-site builder (`taste-skill:design-taste-frontend`) | **Not used** for direction (it would compete with Impeccable). Its craft modules are used | |

Priority when tools disagree: user's words > `docs/design/DESIGN.md` > Hallmark Floor > `brutalist-industrial` > other skills.

Notes:
- Emil Kowalski motion skills are not installed; `taste-motion` covers that layer.
- Node 24 is installed locally and in CI (`.nvmrc`); `engines` = `>=24`.
- Linter: oxlint (from the scaffold). No ESLint, to avoid an extra dependency.

## 12. Roles and plan

| Role | Area | Person |
|---|---|---|
| **R1** | Infrastructure: repo, CI, deploy, DNS, Docker | Özgür Kağan Üstün |
| **R2** | Interface: React, routing, data layer | Muhammet Slek |
| **R3** | Design: visuals, photo/video selection, logo, colour and font choices | Şevval Yıldız |
| **R4** | Content: TR/EN copy, facts with sources, finding photos and videos | Feryal Ceylin Erten |

All four roles were assigned on 2026-12-09. Each person's detailed brief, with limits, is in `docs/guide/roller/` (local only, not committed).

Order of work: repo/CI → tokens + `docs/design/DESIGN.md` → data adapter → hero → pages → quality gate → launch. The design system must be done before the hero, or the hero is built twice.

**Phase 1:**

| Week | Focus | Done when |
|---|---|---|
| 1 | Workspaces skeleton, CI, Router + i18n, data adapter, `tokens.css`, `docs/design/PRODUCT.md` + `docs/design/DESIGN.md`, content schema + first real entries | CI green; `npm run dev` shows routes in TR/EN with static data |
| 2 | Hero video + component, home page sections, all TR copy + EN | Hero < 2 MB, reduced-motion works, Impeccable critique fixed |
| 3 | All content pages, language switch + `hreflang`, responsive pass, Pages deploy | Every route works at the widths in `docs/design/DESIGN.md` on `preview.` |
| 4 | Anti-slop gate (partly done, § 9), ~~Lighthouse CI~~, ~~axe-core~~, ~~SEO (sitemap, meta/hreflang, OG image)~~ (done), polish, three-facts check | Gates pass in CI; site live on `preview.turanteam.tr` |

Status 2026-12-30 (week 4): done except the hero video (H13), the entries for Team and History (H10, H11), the rest of the anti-slop gate and the three-facts check (H19). The test on real phones (H20) is open too.

**Phase 2 (weeks 5–7, on hold since 2026-12-09, H23):**
- Postgres + backend containers, nginx.
- Login, invites, sessions.
- Agenda + `.ics`, read-only Planka board.
- Backups and basic monitoring.
- DNS switch.

Detailed plan with integration points: `docs/project/ROADMAP.md`. Human-only tasks: `docs/project/HUMAN-TASKS.md`. Original checklist: `docs/archive/HANDOFF.md` § 10.

---

## 13. Risks

| Risk | Mitigation |
|---|---|
| Content arrives late (highest impact) | Collect real content in week 1. Placeholders only as `TODO(content)`. The club's Instagram is the main source |
| Hero video or photos get too large | Size limits enforced in CI |
| Team gets stuck on TypeScript | 2-hour onboarding in week 1, lenient on `any` at first |
| Too many skills give conflicting instructions | One tool per layer (§ 11) |
| Panel leaks into phase 1 | `VITE_ENABLE_PANEL=false` plus a CI check that looks for the marker `member-panel` (§ 4.2) |
| Secrets leak into the public repo | `.env*` gitignored, no personal data in `content/`, secret scanning (R1 checks that it is on) |
| Planka API changes | Adapter + cache; the UI never calls Planka directly |

---

## 14. Implementation log

Each change to the system's infrastructure is recorded here (newest first).

### 2026-12-30 — SiteRevamp is published for review

- `ci.yml` also publishes the branch `SiteRevamp` to the preview address, after the same checks. A push to `main` replaces it with the version of `main`. Remove `SiteRevamp` from `ci.yml` after the merge.

### 2026-12-30 — Audit: 242 of 268 findings fixed, one workflow, browser tests

Every file, every page and all documents were checked on 2026-12-29. Of the 268 findings 242 are fixed, 6 are open, 16 need the team and 4 were kept on purpose; the list with its sources is in [`docs/ai/audit-2026-12-29/`](../ai/audit-2026-12-29/README.md); what the next model needs is in [`docs/ai/MODEL-HANDOFF.md`](../ai/MODEL-HANDOFF.md) and [`AGENTS.md`](../../AGENTS.md).

- **Publishing:** `deploy-pages.yml` is gone. `ci.yml` ("Check and publish") has two jobs: `check`, and `publish`, which starts only when `check` is green and only on `main`. Before, a failed check did not stop the publication. Actions are pinned to a commit, permissions are read-only except for `publish`, and a running publication is never cancelled.
- **Checks:** `npm run check` now covers the whole repo (lint, types of `scripts/` too) and ends with `check:dist`, which tests the finished pages: addresses, links, images, titles, share tags, design bans, sizes, no panel code. New `npm run check:browser`: 43 tests in the installed Chrome or Firefox, with axe-core. Lighthouse measured the "not found" page (`/index.html`); now it opens four real pages.
- **New development dependencies:** `puppeteer-core` (drives an installed browser and downloads none) and `axe-core`, both only for `check:browser`; `oxlint` moved to the root. `zod` is now declared where it is used, `@types/node` fits Node 24. Dependabot opens update requests on Mondays.
- **Addresses:** every address ends with `/`, as GitHub Pages serves it; menu, sitemap, canonical and language links agree. `/index.html`, `/team`, `//team/` and `/EN/Team/` lead to the same pages.
- **Prerendering:** 22 pages instead of 10 (project pages answered 404) and a real `404.html`. A page that crashes stops the build. The build time is no longer in the code, so file names change only when the code changes.
- **Navigation:** `<ScrollRestoration/>` plus `<Link to="#…">` for links inside a page. A plain `<a href="#…">` does not work together with it. `main.tsx` gives the first page of a visit its own history key, because React Router calls each of them "default" and would open a newly typed address at the old scroll position. The focus moves to the new page. If a page file is missing after an update, the page reloads once and then shows a message.
- **Language and texts:** the address alone decides the language (`useT`, `useLang`), so a switch never shows two languages. All page texts moved from the components to one file per page in `locales/`; a wrong key fails the type check. `useBi` and `PagePlan` are gone.
- **Content:** Home, Team, History and the project pages show real entries as soon as they are in `content/` (tried with sample data). New fields: `specs`, `coverAltTr/En`, `featured` (projects), `imageAltTr/En` (history), `logoGround` (sponsors); a history date may be a month or a year. The content check also finds misspelled and extra fields, duplicates, missing files and missing translations, and its messages are in Turkish.
- **Media:** new folder `images/club/` for the photos of the workshop and the whole team (400 KB each; `images/team/` is for portraits, 150 KB).
- **Design:** the hero text has its own band under the video; the whole project row is a link, with a drawn arrow (`ArrowText`); one intro style and one kind of section line; logo plates, so that every sponsor logo can be read in both themes; the Team strip is one row at every width; side lists on Home from 105rem; paper always uses the light colours. Values: [`DESIGN.md`](../design/DESIGN.md).
- **Documents:** all of them compared with the new code and corrected (102 findings). `CLAUDE.md`: only outdated facts (state, commands, names of sections); its contradictions between rules wait for the owner.
- **Checked:** `npm run check`; all 43 browser tests in Firefox; axe-core without an open question on 8 pages in both themes; screenshots from 320 to 2560 px; Hallmark `sloplint` on 8 pages, nothing new. Not checked: Safari, real phones, a screen reader, Windows.
- **Open:** content and decisions of the club, listed in the audit's README.

### 2026-12-29 — Sponsors: logo strip scrolled by hand, names shown
- The automatic scrolling and the repeated logos were removed. The strip is a native horizontal scroller (swipe, trackpad, scrollbar, arrow keys) with each sponsor's name under the logo. At most 5 visible on ≥48rem, about 2 on phones; a row that fits is centred.

### 2026-12-29 — Sponsors: centred text and scrolling logo strip
- `Sponsors.tsx` shows sponsor logos in a strip that scrolls left forever (CSS keyframes); 5 logos visible on ≥48rem, 3 on phones. Logos repeat so the loop is seamless; copies are `aria-hidden`. Pauses on hover/focus; with reduced motion it becomes a static centred row.
- Page title and the "why support us" block are centred.

### 2026-12-29 — Home: first three sponsors

- **Content:** the first three real sponsors are in `content/sponsors/index.json`, with PNG logos in `frontend/public/images/sponsors/`.
- **Home:** the sponsor strip reads `useSponsors()` and shows each logo with the name under it, instead of five placeholder boxes. On phones two logos stand side by side.
- **Open:** written permission to show the logos (H16).
- Entry added on 2026-12-30 (commit `3a9efbf`).

### 2026-12-28 — Team: scroll spy on the department strip

- The sticky department strip marks the link of the section currently on screen (the last section whose top has passed 30% of the viewport): bold text, surface background and a 4px signal-red rule under it, via `aria-current="location"`. It follows the scroll up and down. On phones the strip scrolls sideways to keep the current link visible.
- Replaces the first try the same day (a `:target` flash on the section itself), which the team did not want.
- Home "Who we are": the photo now has the same width and height as the statement on wide screens.

### 2026-12-28 — Header: menu centred

- On screens ≥ 60rem the header grid is `1fr auto 1fr`: logo left, menu centred on the page, language and theme switches right.
- The header no longer uses the page container: it spans the full width; on wide screens its side padding is a quarter of the way from 2rem towards the old container edge, ≈62px at 1440px (gutter on phones). Phones unchanged (logo + controls on top, menu scrolls sideways below).

### 2026-12-24 — Texts from the club bylaws

- **Source:** the club's bylaws (*Kurumsal Tüzük*, v1.0), given by the team. The PDF stays local and is never committed: `*.pdf` is now in `.gitignore`, except under `frontend/public/`. The § numbers in this entry are sections of the bylaws, not of this file.
- **Home:** the "Who we are" text follows § 1.1.
- **Team:** "How we work" (§ 4.1 structure, § 4.8 archive, § 7 sprints/Planka) and department descriptions (§ 4.7). The bylaws' terms are used: "Elektrik-Elektronik", "departman kaptanı".
- **Sponsors:** "Why support us" (support goes to projects, § 10.3–10.4; § 4.7.5.1 visibility reporting; § 10.1 in-kind support and school approval) replaces the plan boxes. Contact and deck are still TODO (H31).

### 2026-12-24 — First real project content; results removed

- **Source:** the team (2026-12-24). Aircraft: Bartu (ready-made wooden airframe, fixed wing), Canan (3D-printed plastic, fixed wing), Cenan (quadcopter, orange H-frame). Projects: CNC, and two planned: a camera quadcopter for ArUco marker tests, then a VTOL that lands itself on an ArUco marker.
- **Content:** `content/projects/index.json` has the six projects. `year` and `status` are now optional in `packages/shared/src/projects.ts`, because the team gave neither for the built aircraft; nothing is guessed.
- **Projects page:** a real ruled list (photo, name, "Planned" for concept projects, summary) replaces the plan boxes. **Project detail** shows the cover photo and long text when present.
- **Home:** the hero intro sentence is written from these facts. The aircraft rows show name, type, airframe and flight controller (CubePilot is visible in the Cenan photo); unknown specs stay "—". The club has no competition results yet, so the "strongest result" slot, the results table and its index link were removed, along with the results row on History and the History description's mention of results.
- **Check:** `npm run check` passes; screenshots of Projects and Home checked.
- **Prerender fix:** lists are prefetched into the query cache (`prefetchLists` in `lib/data/hooks.ts`) both at build (`entry-server.tsx`) and before hydration (`prepareHydration`), so the prerendered Projects page contains the projects instead of "Yükleniyor". No hydration errors on 8 pages.

### 2026-12-19 — Team: department lead aligned with the member grid

- On screens ≥ 60rem the lead photo fills the side column down to the last member row (`grid-template-rows: auto auto auto 1fr`), so both end on one line, and it is shorter than the old 4:5 (≈270px at 1440px). The side column is no longer sticky.
- The member grid has 4 columns from 60rem (was 75rem), so the lead stays short at 960–1200px too.
- Phones keep the 4:5 lead above the grid. Measured at 1440, 1024 and 960px: bottoms match to the pixel.

### 2026-12-18 — All scroll experiments removed from the site

- **Why:** the team's feedback on the animations was not positive.
- **What:** TeamAssembly (Home), HangarDoor (Team), BlueprintDraw (Projects) and Takeoff (History) are no longer rendered. Their files moved from `frontend/src/experiments/` to `design/archive/experiments/` (outside the build; README there explains how to bring one back). The Team photo is a plain Slot again; the page-freeze CSS is gone with it.
- **Check:** `npm run check` passes; prerender wrote 10 pages.
- **Same day:** the grey background plane (`components/FlightPath.*`, Home) was removed too and archived next to the experiments.

### 2026-12-14 — Home: first aircraft photos

- **What:** The three image `Slot`s in the Home "Hava araçları / Aircraft" section are now real photos sent by the team.
  - Files: `frontend/public/images/projects/fixed-wing.avif`, `quadcopter.avif`, `high-wing.avif`.
  - Cropped to 4:3 (the slot ratio; also removes the rounded screenshot corners) and saved as AVIF: 1180×885 (46 kB), 1188×891 (69 kB), 336×252 (5 kB). All under the 400 kB project-photo limit in `README.md`.
  - `<img>` with `width`/`height` (no layout shift), `loading="lazy"`, TR/EN alt text that only describes what the photo shows. New `.catalogPhoto` rule in `Home.module.css`.
- **Not done (no source yet):** names, year/competition and specs stay as `Slot`/"—" (H9, H44). File names are neutral and can be renamed to the project slug once names exist (`CONVENTIONS.md`).
- **Known gap:** the high-wing photo arrived at only 348×360 px, so it looks soft on wide screens; a larger original should replace it.
- **Checks:** `npm run check` passes; the prerendered TR and EN home pages contain the three images.

### 2026-12-13 — Sponsors: LiveryStickers experiment removed

- **What:** Deleted the aircraft-with-logo-stickers scroll animation from the Sponsors page.
  - Removed the import and the single line in `Sponsors.tsx`.
  - Deleted `frontend/src/experiments/LiveryStickers.tsx` and its CSS module (used nowhere else).
  - Removed its row from `REPO-MAP.md`.
- **Why:** Requested by the team; the stickers also implied sponsor logos go on the aircraft, which was never confirmed.
- **Not touched:** `useScrollProgress.ts` (shared with the other experiments) and the remaining experiments.
- **Note:** The old log entries about LiveryStickers below are kept as history.

### 2026-12-10 — Prerendering (ROADMAP 4.1, first part)

- **What:** The build now writes ready-made HTML for all 10 public pages (5 × TR/EN).
  - `vite build --ssr src/entry-server.tsx` renders each URL with React Router's static handler.
  - `scripts/prerender.ts` puts the result into `dist/<path>/index.html` with the page's title, description, canonical, hreflang and its lazy chunk's CSS (from the Vite manifest).
  - The main CSS is inlined.
  - `404.html` stays the empty shell for unknown URLs and project details.
- **Client:** `main.tsx` hydrates when `#root` has content. `prepareHydration()` sets the language and resolves the lazy page before the router is created, because the router copies routes at creation. `ThemeToggle` starts as 'light' like the build, then reads the real theme in an effect.
- **No new dependencies.** `dist-ssr/` is gitignored.
- **HangarDoor freeze is now pure CSS:** `:has(.frame)` + `@supports (animation-timeline: scroll())`, active from the first paint. Doing it in JS after hydration caused CLS 0.287 on Team desktop; it is now 0.008. The JS path remains only for browsers without scroll timelines.
- **Checks:**
  - No hydration errors on 8 pages (TR/EN).
  - Client navigation works.
  - The door still holds the page still (title at 125px through the door phase).
- **Lighthouse after the change** (before → after, performance):

  | Device | Before | After |
  |---|---|---|
  | 320 px | 77–87 | 86–97 |
  | 360 px | 76–87 | 84–91 |
  | Tablet | 74–84 | 78–90 |
  | Desktop | 99–100 | 99–100 |

  Accessibility, best practices and SEO stay at 100.
- **What still limits mobile:** Mobile LCP is about 2.6–3.0 s, and it is almost all "render delay" under Lighthouse's 4× CPU throttle. The JS bundle (≈130 KB gzip: React, React Router, i18next, TanStack Query; about 72 KB unused on first load) runs before first paint in the simulation.
- **Next levers (not done):** Trim or replace i18next and TanStack Query in phase 1, or delay hydration until after first paint.
- **Testing note:** `vite preview` serves `/team` (no trailing slash) with the root HTML. GitHub Pages serves `team/index.html`, so test with `/team/`.

### 2026-12-10 — Lighthouse: 320 / 360 / tablet / desktop

- **Scope:** 5 pages × 4 devices.
- **Scores:**

  | Device | Accessibility · Best practices · SEO | Performance |
  |---|---|---|
  | Desktop | 100 · 100 · 100 | 99–100 |
  | 320 px | 100 · 100 · 100 | 77–87 |
  | 360 px | 100 · 100 · 100 | 76–87 |
  | Tablet | 100 · 100 · 100 | 74–84 |

  CLS ≤ 0.008 on every page.
- **Fixed:** `LangToggle` failed label-content-name-mismatch: the visible text read "TREN" against the label "TR EN: …". A real space now sits between the spans; the audit passes.
- **Why mobile performance is lower:** On mobile the LCP is about 3–3.9 s. It is text that appears only after the JS bundle (≈423 KB raw, ~72 KB unused on Home) renders, behind a render-blocking CSS file (simulated ≈1.5 s on slow 4G). The structural fix is prerendering the HTML (ROADMAP 4.1).

### 2026-12-10 — Experiments trimmed

- **Removed (user decision):** The "5 departman, 1 uçak." caption in TeamAssembly. The pre-flight checklist experiment and its files are deleted, so Team has one scroll pattern (the hangar door) and sloplint F8 is resolved.

### 2026-12-10 — Anti-slop audit after the experiments

- **Fixed:** Removed dead red CSS in Team; the pre-flight "Kalkışa hazır." is in the text colour; LiveryStickers is clipped to its frame.
- **Details:** `AI-PATTERNS-TO-AVOID.md` § "Full-site audit after the experiments".

### 2026-12-10 — Experiments: see-through scattered parts; full dimension set

- **TeamAssembly:** While the parts are scattered they cross the department cards above. Their shapes now go from 15 % opacity to solid as they assemble, and the drawing is clipped to its own frame (`overflow: hidden`), so parts fly in from its edges and never cover the cards. The department names stay readable.
- **BlueprintDraw:** Three dimensions: wingspan, overall length (tail tip to propeller) and tail span. Each has extension lines and arrowheads, and its red line draws and fades in together with its label. All values stay "—" until real figures exist.

### 2026-12-10 — Wing planform: straight trailing edge

- **Change:** BlueprintDraw and TeamAssembly wings now have a straight trailing edge, at right angles to the fuselage, with only the leading edge swept back. Before, the trailing edge was angled too.
- **TeamAssembly stripes:** Moved to stay inside the new outline.
- **Rule:** Recorded in `DESIGN.md`.

### 2026-12-10 — Experiment shapes checked against real aircraft

- **Fixed:** BlueprintDraw wings were forward-swept; they are now swept back. The Takeoff tail fin leaned the wrong way; its leading edge now sweeps back and its trailing edge is near vertical. LiveryStickers logos spilled off the fuselage and fin; they are now sized from the outline coordinates.
- **Checked:** TeamAssembly (wings and tail already swept back) and HangarDoor (based on the sectional-door sources).
- **New rule:** `DESIGN.md` § "Real-world reference rule".

### 2026-12-10 — EXPERIMENTS: one per remaining page (removable)

- **`experiments/BlueprintDraw.*` (Projects):** A top-view UAV drawing draws itself line by line on scroll; the dimension and label show "—" (no real figures).
- **`experiments/Takeoff.*` (History):** A plane rolls down a runway past V1 / VR, rotates, retracts its gear and climbs away.
- **`experiments/LiveryStickers.*` (Sponsors):** Three "Logo" stickers fly in and press onto an aircraft. ⚠️ This implies sponsor logos go on the aircraft; confirm with the team before real use.
- **Removing:** Each is one line plus an import at the end of its page.
- **Scroll ranges:** Tuned so each reaches 1 on short pages; measured at 1440.
- **sloplint:** It flags "2 scroll patterns on one page" for Team (hangar door + checklist), against its budget of one per page. Accepted while these are experiments; pick one before launch.

### 2026-12-10 — EXPERIMENTS: hangar door and pre-flight checklist (removable)

- **`experiments/useScrollProgress.ts`:** A shared helper, also used by TeamAssembly. It writes scroll progress 0..1 into `--p`. Reduced motion sets 1 immediately.
- **`experiments/HangarDoor.*` (Team page):** A sectional door of 7 hinged panels with "EKİP" painted across it covers the team photo.
  - **Motion:** Modelled on how real sectional doors move (Wikipedia "Garage door"; Clopay track guide). The panels rise together, and each one rounds the top curve and tips back (rotateX to 90° with perspective) to lie flat under the ceiling, behind a header beam.
  - **Page freeze:** The whole page stays still while the door opens. 0.9 × screen height of scroll is added above `#root`, and `#root` is pulled up by (R − scrollY) while scrollY < R. From scrollY ≥ R nothing is transformed, so the normal layout and sticky elements work. Cleaned up on unmount.
  - **Shake fix:** The freeze and the door progress use CSS scroll-driven animations (`animation-timeline: scroll()`, `@property --p`) where supported. JS set them one frame after the scroll, which wobbled when people scrolled in small steps. The JS version stays as a fallback.
  - **Measured at 1440 in 40px steps:** The title holds at 125px through the whole door phase, then scrolls normally.
  - To remove: unwrap the `Slot` in `Team.tsx`.
- **`experiments/PreflightChecklist.*` (Team page, after Yönetim):** Five generic pre-flight items, one per department. They tick in order with scroll, then "Kalkışa hazır." appears. No club facts are used.
  - To remove: delete its line in `Team.tsx`.
- **Anti-slop check:** sloplint shows no new findings. No glow, blur, gradient, shadow or typewriter effects; only tokens.

### 2026-12-10 — EXPERIMENT: team assembly animation (removable)

- **What:** `frontend/src/experiments/TeamAssembly.*`, placed at the end of the Home team section. Five parts fly in with scroll and snap into one UAV:
  - Mekanik: fuselage, then each swept-back wing as its own part from a different direction
  - Elektronik: avionics box
  - Yazılım: `{ }` autopilot
  - Tasarım: tail
  - PR: one red stripe on each wing, mirrored

  Once assembled, the propeller spins and "5 departman, 1 uçak." appears.
- **How it works:** Pure SVG and CSS, driven by one `--p` variable from scroll; no dependency. With reduced motion it shows the finished aircraft without spinning.
- **To remove:** Delete `src/experiments/` and the two lines in `Home.tsx` (the import and `<TeamAssembly />`).

### 2026-12-10 — Screenshot + reviewer-agent loop; consistency fixes

- **Method:** Taken from a Turkish talk on why AI-made sites look alike. Full-page screenshots at 1440 and 390 px are reviewed by a designer subagent, which returned 10 findings.
- **Fixed:**
  - One h1 size on every page.
  - The CTA rows use the condensed heavy display face, and their arrow never wraps alone.
  - The Team index is one scrolling row on phones.
  - The sponsor strip is a filling grid.
  - The results table hides the source column under 40rem and uses one dash style.
  - Home sections share one thin strong rule.
  - Home departments are a ruled list on phones.
  - The Team lead tile is full width.
- **Not applied:**
  - Confining the flight path to the gutters: the user likes the plane as it is.
  - Turning the red language switch neutral: brand colour, no user request.
- **Not adopted from the talk:** AI-generated photos and video. The site shows only real club media.

### 2026-12-10 — Stronger nav; full settings sweep

- **Nav:** Links are now in full text colour, weight 600 and body size; the current page has a 3px signal-red underline. Under 30rem the font is smaller and the gap tighter, so all five links fit on one line from 360 px up. Below 22rem (320 px phones) the gap is smaller and the weight is regular, so TR fits too (measured 288/288); 360 px is unchanged.
- **Sweep:** 7 routes (incl. a project detail and a 404) × TR/EN × light/dark × 360/820/1440, automated.
  - No console errors and no page-level horizontal scroll; exactly one h1 per page; the `lang` attribute is correct.
  - Flags checked and accepted: the visually hidden theme label (intended); the sponsor strip scrolls sideways (intended).

### 2026-12-10 — First real copy (verified facts only)

- **Filled:** Home hero intro and the "Biz kimiz" statement (TR + EN).
- **Sources:** Only facts from `RESEARCH-SCHOOL-AND-TEAM.md`: school name and Başakşehir (official MEB site); club name, ~40 members and five departments (club).
- **Left out:** Founding years (history kept off the site by the user's decision), results, the team-workflow text and aircraft (no source).

### 2026-12-10 — Visual check, desktop and mobile

- **Checked:** 5 pages at 1440 and at 390 px.
- **Fixed:** On short pages the footer floated mid-screen; `#root` is now a full-height flex column. The Team header meta squeezed beside the title on mobile; it now stacks under 48rem.
- **Accepted:** On mobile, the flight path crosses text faintly. It is a design choice and stays.

### 2026-12-10 — Anti-slop scan fixes

- **Scan:** Hallmark sloplint on `dist`.
- **Fixes:** skip-link contrast (black on black → black on red); mono label voice removed from `dt`, `th` and `.who`; pure `#fff` tinted.
- **Details:** Remaining items and the reasons are in `AI-PATTERNS-TO-AVOID.md`.

### 2026-12-10 — Wide-screen layout; history draft noted

- **Wide screens (≥ 100rem):** `--container` goes from 76rem to 84rem.
- **New `SectionIndex` component:** A fixed list in the left margin that links to the Home sections and marks the current one with IntersectionObserver. It is hidden while the hero is visible and respects reduced motion. Home sections got `id`s.
- **Right margin:** `MarginLinks` mirrors it with Instagram, Sponsor ol → and Başa dön, with the same visibility rules.
  - **Fade:** It fades with scroll before `#contact`: opacity 1 until the section top is 1.6 screens away, 0 once it enters the screen. At 0 it is hidden from focus.
  - **Measured at 1920×1080:** 1 → 0.86 → 0.40 → 0.
- **History draft:** Written into `RESEARCH-SCHOOL-AND-TEAM.md` § 4 by the user's decision, not into `content/history/`.

### 2026-12-10 — Club name: full plus short

- **Decision (user):** Full name "Turan Havacılık ve Bilişim Kulübü" in titles and meta descriptions; short name "Turan İHA" in the hero ("TURAN / İHA Kulübü", EN "UAV Club").
- **School site:** It lists the club as "Demiröz İHA Kulübü"; the club says this is wrong. It is recorded in the research note, with no public source for the 2021 founding. The history `source` field is optional free text, so it can say "Kulübün kendi beyanı".

### 2026-12-10 — Official club name

- The club's official name is **Turan Havacılık ve Bilişim Kulübü** (EN: Turan Aviation and Informatics Club).
- **Site:** The TR/EN meta descriptions, the `index.html` description and the hero were renamed. The hero shows "TURAN" plus the full name on a smaller line (`.heroSub`).
- **Docs:** CLAUDE.md, README, BASLANGIC-REHBERI, PRODUCT and the research note were updated. `TEST-RAPORU.md` keeps the old name, because it is a dated report.
- **Facts added to the research note:**
  - The school was operating in the 2020–2021 school year.
  - The club was founded in 2021.
  - KİTT-TURAN is confirmed as a different team.

### 2026-12-10 — School and team research

- New `docs/project/RESEARCH-SCHOOL-AND-TEAM.md`: facts from the school's official MEB site (address, 496 students, 16 classrooms, boarding, 120 intake, "İha, Siha" listed as science activities, TEKNOFEST/TÜBİTAK project areas) and aggregator data, each marked with its reliability.
- **No public source** names our team or its results.
- **Name clash:** "KİTT-TURAN" is a different school's TEKNOFEST-winning UAV team. Rule: always pair "Turan" with the school name.

### 2026-12-10 — Lighthouse on every device, with and without media

Lighthouse 12 was run locally on 5 pages × 3 devices: mobile, tablet 820×1180 and desktop. Each combination ran once, so the scores vary by a few points.

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Placeholders, desktop | 100 | 96 → **100** | 100 | 100 |
| Placeholders, mobile/tablet | 76–90 | 96 → **100** | 100 | 100 |
| Temporary test images + video, desktop | 99–100 | 100 | 100 | 100 |
| Temporary test images + video, mobile/tablet | 79–89 (LCP 3.1–3.8 s, the video poster) | 100 | 100 | 100 |

**Fixed:**
- **Language toggle, contrast:** White text on `#FF0000` is 4.0:1, which fails AA. The `--color-signal-contrast` token is now black (5.3:1).
- **Language toggle, accessible name:** It now contains the visible text ("TR EN: …").

**Found with media (to do when real media arrives):**
1. **Responsive images:** Add `srcset`/`sizes` (about 100 KiB saved on mobile).
2. **Hero poster:** It is the mobile LCP element; keep it ≤ 60 kB and preload it.
3. **Hero text:** On desktop the title sits directly on the video, so readability depends on the footage. Give the copy a solid band, or choose footage that is calm bottom-left (H13).
4. **Sponsor logos:** A small CLS (0.015); give them fixed dimensions.
5. **Main mobile cost without media:** The JS bundle (≈ 130 kB gz) and the Archivo font (≈ 175 kB for latin + latin-ext). The planned fix is still prerendering (ROADMAP 4.1).

The test media (generated sky images and an 8 s VP9 clip) lived only in `public/test-media/` and in a local `Slot` patch. Both were removed and were never committed.

### 2026-12-10 — Work moves to `main`

- **Merge:** `özgürünkurabiyedeposu` was fast-forward merged into `main`.
- **Deploy:** `deploy-pages.yml` now runs on push to `main` (plus manual). H21 ✅.
- **From now on:** Work happens on `main`. `özgürünkurabiyedeposu` is kept but unused.
- **Docs:** The branch rules in CLAUDE.md, README (including all upload/edit links), BASLANGIC-REHBERI, DOSYA-REHBERI, CONVENTIONS, ROADMAP, REPO-MAP and HUMAN-TASKS were updated. Older log entries keep their original wording.
- **Check:** The `github-pages` environment allows every branch ("No restriction", 2026-12-05), so `main` can deploy.

### 2026-12-10 — Placeholders calmed

- **`Slot`:**
  - Media placeholders are flat `--color-surface` frames with a small caption ("Görsel gelecek"); text placeholders are muted lines.
  - Removed: dashed borders, the red uppercase tags and mono type.
  - All labels are now sentence case, and the "TODO" markers are gone.
- **`PagePlan`:** The heading is muted sans and the rule is thin.
- **Mobile hero:** The video slot is 16:9 and the forced full-screen height now applies only from 60rem up. This removes the empty gap under the video on phones.

### 2026-12-10 — Full-site AI-tell audit and fixes

- **Fonts:** `@fontsource/space-grotesk` and `@fontsource/jetbrains-mono` were replaced by `@fontsource-variable/archivo` (weight 800, `font-stretch: 82 %` via the `--display-stretch` token) and `@fontsource/ibm-plex-mono`. The number of dependencies is unchanged.
- **Home:**
  - Removed the hero data bar (fake telemetry), the catalog meta line and the row counters.
  - Section labels are now real headings.
- **Team:** Removed the department numbers; the labels are normal headings.
- **Footer:** Column heads are no longer uppercase mono.
- Details in `AI-PATTERNS-TO-AVOID.md`, under "Full-site audit".

### 2026-12-09 — Human design principles (evidence-graded)

- New `docs/design/HUMAN-DESIGN-PRINCIPLES.md`: findings that were read and checked, graded A/B/C.
  - Lindgaard 2006, full text.
  - Tuch 2012, abstract.
  - Reinecke 2013, full text.
  - Aesthetic-usability effect and F-pattern, practitioner research.
  - Line length, mixed evidence.
- It also lists claims that were **not used** because they were unverified or overstated (for example "75 % of credibility…", the overstated reading of "50 ms").
- **Key consequence:** keep the structure familiar and make the surface distinctive; fewer elements per screen. `DESIGN.md` links the file.

### 2026-12-09 — Phase 2 on hold; third anti-AI round

- **H23 / phase 2 on hold:** The VPS question goes to the team first; no phase 2 work is done until then.
- **`AI-PATTERNS-TO-AVOID.md` § 9:** New tells added: oatmeal pastiche, mono eyebrows, fake telemetry, context leakage, happy-path-only design, near-match values.
- **Page ground:** Light page ground changed from warm `#F6F6F3` to neutral `#F3F3F3` (surface `#E9E9E9`, line `#D4D4D4`), so it no longer reads as the oatmeal pastiche.
- **Copy:** A grep of the copy for promo verbs and stack names came back clean.

### 2026-12-09 — H21 preview decision, countdown shelved, phase 2 infra decision list

- **H21 (partial):** The preview deploys on every push to `özgürünkurabiyedeposu`; the workflow already did this, so nothing changed in it. Which branch deploys the live site stays open until phase 2. ROADMAP 3.6 ✅.
- **H33 / 3.10:** The countdown is shelved because no competition is planned yet.
- **Phase 2 infrastructure:** `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md` lists the needs and decisions K1–K10 with recommendations.
  - **Seen from outside:** `git.turanteam.tr` runs on the team's own server behind Caddy (DNS only). Planka and the apex are behind the Cloudflare proxy.
  - **Recommendation:** reuse that server and Caddy if resources allow, with Cloudflare Full (strict), off-server nightly backups, and GitHub Actions → SSH deploy.
  - **If chosen,** § 8 changes "nginx" to "Caddy".
- Fixed a wrong task ID in ROADMAP 5.10 (H35 → H36).

### 2026-12-09 — Handover rule: R3/R4 gather, R1/R2 enter

- R3 and R4 (PR members) do not use GitHub. They write text, find and choose photos and videos, and work on visuals, then hand the material to R1/R2. R1/R2 (with Claude) do every JSON edit, translation update, media compression and upload.
- Role descriptions in § 12 and `HUMAN-TASKS.md` were changed to match, and content tasks now read "R4 gathers → R1/R2 enter". The local role briefs were rewritten.

### 2026-12-09 — Roles complete (H27 ✅)

- R3 Şevval Yıldız (design), R4 Feryal Ceylin Erten (content). Role tables in § 12, `HUMAN-TASKS.md`, ROADMAP, README and DOSYA-REHBERI are updated; tasks that said "PR (pending)" now name the role.
- Per-person role briefs (tasks, upload paths, limits, definition of done) are in `docs/guide/roller/ROL-R1…R4-*.md`. They are **local only** (gitignored), because they name students and the repo is public.

### 2026-12-09 — Second anti-AI research round applied

- `AI-PATTERNS-TO-AVOID.md` § 8 adds about 20 more tells (fonts, tonal layering, copy formulas, per-page meta, legal page, forms, technical tells), and the self-audit was extended.
- **Site changes:**
  - Light page ground `#FFFFFF` → `#F6F6F3` (surface `#ECECE8`, line `#D6D6D1`); contrast re-checked (muted text ≈ 6.3:1, small red ≈ 5.3:1).
  - Unique TR/EN meta descriptions for Projects, Team, History and Sponsors.
- H29 now says to avoid fonts on AI-default lists (including the current Space Grotesk).
- Hallmark sloplint on `/`, `/team`, `/projects`: clean (static tier).

### 2026-12-09 — Anti-AI-pattern checklist; fake status tag removed

- New `docs/design/AI-PATTERNS-TO-AVOID.md`: traits from published anti-slop catalogues (sources not named), grouped into colour, type, layout, components, imagery, motion, copy and code. Each trait has a severity and our rule, followed by a self-audit of the site. `DESIGN.md` now points to it.
- The self-audit found one strong tell: the "● SİSTEM ÇEVRİMİÇİ" hero tag, a fake live status. It was removed from `Home.tsx` and `Home.module.css`.

### 2026-12-08 — Links to the team's own Git and Planka

- New `frontend/src/app/links.ts`: Instagram, `https://git.turanteam.tr` (the team's self-hosted Git) and `https://planka.turanteam.tr` (Planka task board). Every external link reads from this one file.
- The footer now has 3 columns: school · Follow (Instagram) · Team tools (Git, Planka, each marked "member sign-in"). External links open in a new tab.
- Both hosts answered when checked: Git 303 → `/explore`, Planka 200.
- Phase 2 step 5.8 and the task app 6.1 will use `planka.turanteam.tr` as the Planka API base (H24).

### 2026-12-08 — Plan: site additions, panel content management, member apps

The plan only; no code yet.
- **`ROADMAP.md`**: new § Phase 1+ (steps 3.7–3.11: results ledger, sponsorship page and PDF, news/blog, countdown, press), new Phase 2 steps 5.10–5.13 (roles, content editor, media library, approval and audit log) and new § Phase 3 member apps 6.1–6.8 (tasks, announcements, calendar, inventory, flight log, knowledge base, attendance, alumni). Priority rows 24–28 were added.
- **`HUMAN-TASKS.md`**: H31–H41 added. H15 is closed (no open application).
- **Planned data models** (to be added to § 5 when built): `Announcement`, `Event`, `Item`, `Loan`, `FlightLog`, `Doc`, `Attendance`, `AuditLog`, `NewsPost`. `User.role` gains `advisor`, `lead` and `alumni`.
- Every member app lives in `features/panel/` and stays out of phase 1 builds (`VITE_ENABLE_PANEL=false`).

### 2026-12-08 — Team page for ~40 members, 5 departments, alumni; equal-height slots

- **Schema** (`packages/shared/src/team.ts`): added `department` (enum `mechanical | electronics | software | design | pr`), `lead` and `graduationYear`. Alumni are `active: false` plus `graduationYear`.
- **`Team.tsx` rebuilt:**
  - group photo;
  - leadership (advisor, captain, how the team works);
  - a sticky department index;
  - one row per department, with a sticky side (number, name, scope, member count, lead) and a dense 2/3/4-column member grid;
  - an alumni ledger (class of, name, department, now).
- **Home:** the "Ekip" strip now shows the 5 real departments.
- **`Slot`:** boxes fill their grid cell (equal heights next to each other), shrink inside narrow cells, and ratio boxes size from width only. This fixes the uneven boxes on Sponsors and Projects.
- **New task:** H30 (team list).

### 2026-12-08 — Flight path tuned

- **Reaches the end:** progress now runs from "wrapper top at mid-screen" to "page scrolled to the bottom", so the plane always finishes the route.
- **Slower:** the plane eases toward the scroll target (factor 0.06 per frame), so it glides behind the scroll.
- **Desktop edges:** the route box spans the full window width (`inset-inline: calc(50% - 50vw)` at ≥ 60rem) and swings 3–97 %. `body { overflow-x: clip }` prevents sideways scroll.

### 2026-12-08 — Scroll motion replaced: background flight path

- Removed the scan-in CSS animation.
- Added `components/FlightPath.tsx`: an SVG dashed S-curve route (100×1000 box, stretched, `vector-effect: non-scaling-stroke`) behind every home section after the hero.
- A plane silhouette is placed with `getPointAtLength` from scroll progress and rotated along the route. Updates are rAF-throttled, with passive listeners.
- Faint (opacity about 0.15), `aria-hidden` and `pointer-events: none`. The plane is parked under reduced motion.

### 2026-12-08 — Scroll motion: "scan-in"

- **What:** home sections, titles, catalog rows, table rows, discipline columns, telemetry cells and audience rows reveal left to right with a `clip-path` wipe, like paper under a scanner. A red scan line runs once along the catalog's thick rule.
- **How:** pure CSS scroll-driven animation (`animation-timeline: view()`) in `Home.module.css`, with no JS, no timers and nothing that loops. It is tied to scroll position, so it plays backwards when scrolling up.
- **Gated:** by `@supports` (browsers without scroll timelines show the static page) and by `prefers-reduced-motion`.

### 2026-12-08 — White hero in light mode, stable header controls

- `--color-band-*` tokens: the hero is white with black text on the light theme and stays dark on the dark theme.
- **Header:** the TR/EN and theme controls moved out of the wrapping menu into a fixed `.controls` slot.
  - Phone: logo and controls on row 1; the menu on row 2 as one sideways-scrolling line, which no longer wraps by word length.
  - Desktop: logo, menu, controls.
  - `ThemeToggle` has a fixed minimum width, so switching language moves nothing.

### 2026-12-08 — English mode fully English

- Placeholder labels on Home, PagePlan and Slot were Turkish-only.
- New `frontend/src/lib/i18n/useBi.ts`: `b('tr', 'en')` returns the text for the current language. It is for temporary layout labels only; real copy stays in the `locales/*.json` files.
- Every label and section title now has both languages.
- The school name in EN was checked: "Hacı Şöhret Demiröz Science High School" (proper name kept, "Fen Lisesi" translated).

### 2026-12-08 — Mobile hero fix, no "join" action, Instagram link

- **Mobile hero:** below 60rem the video sits above the title instead of behind it, and the status tag is in the flow. Desktop keeps the full-bleed overlay.
- **No "join the team" action anywhere:** the club selects its members. Updated `PRODUCT.md`, removed the join slot from Team, and removed the row from the Home audience list.
- **Home audience rows are real links now:** "Sponsor ol" goes to /sponsors; "Instagram'da takip et" opens `instagram.com/turan.havacilik` in a new tab.

### 2026-12-08 — TR/EN toggle, Home tab, page plans, fonts marked temporary

- `LangToggle.tsx`: a "TR | EN" switch with a red thumb that slides to the new language. The previous language is kept in `sessionStorage`, so the slide plays after the route change. Respects reduced motion.
- The navigation now has a Home / Ana sayfa tab (`end` match).
- `PagePlan.tsx`: Projects, ProjectDetail, Team, History and Sponsors show a "Sayfa planı" block of labelled Slot boxes under their real data. Existing data rendering is unchanged.
- `ThemeToggle` reads the theme on first render (lint fix).
- Fonts are temporary: new task H29. The swap is limited to the `--font-*` tokens and the imports in `global.css`.

### 2026-12-08 — Home layout redesign: less repetitive

- Sections now have different structures, following the traits in `DESIGN-REFERENCES.md`:
  - full-bleed hero video with a status tag and a telemetry stat bar;
  - an asymmetric "who we are" section;
  - an aircraft catalog of rows with `01 / 03` counters and spec tables;
  - a results ledger table;
  - team columns by discipline;
  - a sponsor strip;
  - audience action rows.
- This replaces the uniform numbered card grids.

### 2026-12-08 — Home layout plan with labelled slots

- `Home.tsx` now shows the planned layout: hero (video + title + text 1 + button), then 01 facts, 02 about, 03 projects, 04 timeline, 05 sponsors and 06 contact.
- Every missing item is a dashed `Slot` box (VİDEO / GÖRSEL / METİN) until the real content arrives.
- The favicon link has `?v=2` so browsers drop the cached old icon.

### 2026-12-08 — Brand palette and themes (week 2 start)

- New brand files from the team (via `main`, commit `48c0aa4`) are pulled into the work branch.
- `tokens.css` was rewritten: brand primitives plus light and dark colour roles via `data-theme` and `prefers-color-scheme`.
- Added `Logo.tsx` and `ThemeToggle.tsx`; the header now uses both. A no-flash theme script is in `index.html`.
- `favicon.svg` is now `turanicon` on a black square.
- H7 ✅, H8 ✅.

### 2026-12-08 — PR #1 merged into `main`

- The team merged PR #1 (`özgürünkurabiyedeposu` → `main`) as merge commit `6f6c5bc`. CI on `main` is green.
- Difference between the branches afterwards: `main` is 2 commits ahead (the merge and `349cc59`) and has a root `CNAME` with `turanteam.tr`. The work branch removed that file on purpose; in Actions mode only `frontend/public/CNAME` (`preview.turanteam.tr`) is used. Otherwise the trees are identical.
- A PR `main` → `özgürünkurabiyedeposu` would bring the root `CNAME` back. Recommended: delete the root `CNAME` on `main` first. Claude cannot open PRs here (no `gh`/token), so the team opens it from the compare page.

### 2026-12-07 — Logo and favicon uploaded (H8, partial)

- The team added `frontend/public/brand/turan-logo.svg` (74 kB) and replaced `frontend/public/favicon.svg` (2.9 kB).
- Checked: valid SVG, no scripts or event handlers or external links. The logo embeds one PNG as a data URI (the "N").
- Rendered on light and dark: both are designed for dark backgrounds.
- Open items for H8 are recorded in `docs/design/DESIGN.md` § Brand assets: a light-background variant, a cropped viewBox and a square favicon.
- H7: colours extracted (red `#FF0000`, white); the official red is still to be confirmed.

### 2026-12-07 — H0 done, roles assigned

- H0 ✅: TXT `_github-pages-challenge-turaniha26.turanteam.tr` is present on Cloudflare (verified from outside). Its guide moved to `docs/archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md`.
- H27 🟨: R1 Özgür Kağan Üstün, R2 Muhammet Slek, R3 and R4 **PR** (pending recruitment). Role tables in § 12 and `HUMAN-TASKS.md` are updated.

### 2026-12-07 — Task guides: guide while open, archive when done

- New rule (`CONVENTIONS.md` § 2): open human tasks get a guide at `docs/guide/GOREV-<ID>-<SHORT-NAME>.md`, which moves to `docs/archive/` when the task is done.
- Added `docs/guide/GOREV-H0-ALAN-ADI-DOGRULAMA.md` (H0, open).
- Moved `docs/guide/DNS-VE-YAYIN-REHBERI.md` to `docs/archive/` (its tasks H1–H5 are done) with an archive note.
- All links were updated.

### 2026-12-07 — Default branch stays `main`

The team decided not to change the default branch (H28 closed).
- The deploy keeps running on push to `özgürünkurabiyedeposu`; the "Run workflow" button stays hidden.
- The GitHub repo front page shows `main`'s README, so the team uses the branch link instead.

### 2026-12-07 — Launch checks on the live preview

| Check | Result |
|---|---|
| HTTPS | Enforced; `http://` → 301 → `https://`; Let's Encrypt cert valid to 2027-03-07 |
| Routes in headless Chrome | 8/8 correct, TR and EN |
| Bug found: `/sponsors` → 301 → `/sponsors/` | Caused by the `frontend/public/sponsors/` asset folder, which has the same name as the route. Moved to `public/images/sponsors/`, refs updated, and a CONVENTIONS rule added (no `public/` folder may share a route name). The build now deletes `.gitkeep` files from `dist` |
| Lighthouse live, home, median of 3 | Desktop 100/100/100/100. Mobile: performance 87 (FCP 1.6 s, LCP 1.6 s, TBT 478 ms, CLS 0), accessibility 100, best practices 100, SEO 100 |
| Deep-link HTTP status | Still 404 with correct content (SPA fallback); prerendering is planned (ROADMAP 4.1) |

P0 (H1, H3, H4, H5) are all done. Week 2 (design) is next.

### 2026-12-07 — HTTPS certificate issued

- From the team's screenshot: custom domain `preview.turanteam.tr`, "DNS check successful"; "Enforce HTTPS" still unavailable ("certificate has not yet been issued").
- Live check right after: the site already serves a **Let's Encrypt** certificate for `preview.turanteam.tr` (issuer YR1, valid until 2027-03-07, verify ok, HTTP/2 200). The settings page simply lagged.
- No CAA records exist on the zone, so nothing blocks issuance.
- H1 ✅; H5 pending (reload the page, tick the box).
- `.gitignore` now ignores root `Screenshot*` files shared with Claude.

### 2026-12-07 — Preview live

| Check | Result |
|---|---|
| Deploy run 47888210411 (push of `e4c3a1a`) | ✅ success, so Pages Source is now GitHub Actions |
| `preview.turanteam.tr` | Serves the React build (`/assets/index-*.js`, `#root`) |
| Rendered in headless Chrome | `/` "Turan İHA Takımı" (tr), `/projects`, `/en/team` (en), `/yok` → 404 page: all correct |
| `sitemap.xml`, `robots.txt` | 200 |
| Deep links | Content is correct, but the HTTP status is 404 (SPA fallback via `404.html`). Prerendering in week 4 fixes this (ROADMAP 4.1) |
| HTTPS | Certificate still `*.github.io`; `turaniha26.github.io/turanweb/` still redirects to `turanteam.tr`. Team to confirm the custom domain is `preview.turanteam.tr`, then H5 |
| Root `CNAME` (`turanteam.tr`, made by GitHub in branch mode) | Removed from the work branch: in Actions mode only `frontend/public/CNAME` matters. `main` untouched |

### 2026-12-07 — Deploy on push

| Change | Why |
|---|---|
| `deploy-pages.yml` gets `on: push: branches: [özgürünkurabiyedeposu]` (keeps `workflow_dispatch`), and `npm run check:budgets` is added before the build | The team could not find "Run workflow": GitHub shows it only for workflows on the default branch (`main`) |
| Removed `.github/workflows/main.yml` | Created empty from GitHub's "New workflow" (`0820e53`, `turaniha26`); it failed on every push and was not needed |
| New optional H28: default branch → `özgürünkurabiyedeposu` | Shows the new README on the repo page and the manual button; `main` is untouched |

The deploy job still needs Pages Source = **GitHub Actions** (H1); in branch mode the deploy step fails.

### 2026-12-07 — Third check: DNS done, Pages source still wrong

| Check | Result |
|---|---|
| Cloudflare `preview` | ✅ `CNAME turaniha26.github.io`, DNS only; resolves to GitHub 185.199.108–111.153 (H3 done) |
| `http://preview.turanteam.tr` | 200 from GitHub, but the content is **the README rendered by Jekyll 3.10** (title "✈️ TURAN İHA Kulübü Web Sitesi \| turanweb"), not the React build (no `#root`, no `/assets/index-*.js`) |
| `https://preview.turanteam.tr` | Certificate is still `*.github.io`; not issued for the custom domain yet |
| Our deploy workflow | Never run; only "pages build and deployment" (branch mode) runs exist |
| `turaniha26.github.io` → "Merhaba" | A separate user-site repo, unrelated to this project |
| `turaniha26.github.io/turanweb/` | Still redirects to `turanteam.tr` (old value or cache); the root `CNAME` file in the branch still says `turanteam.tr` |
| `main` | Unchanged since `349cc59 Create CNAME` |

Remaining: H1 (Source → GitHub Actions; domain `preview.turanteam.tr`), H4 (run deploy), H5 (HTTPS). After that, remove the root `CNAME` from the work branch. Docs updated: `HUMAN-TASKS.md`, `TEST-RAPORU.md` § 5b, the guide's error table.

### 2026-12-07 — Second DNS / Actions check

| Check | Result | Needed |
|---|---|---|
| `preview.turanteam.tr`, authoritative + 1.1.1.1 + 8.8.8.8 | Proxied `A` 104.21.10.46 / 172.67.189.238 → still **525** | `CNAME preview → turaniha26.github.io`, DNS only (H3) |
| GitHub Actions runs | Three **"pages build and deployment"** runs on `özgürünkurabiyedeposu` (2 cancelled, 1 success). Our `Deploy preview to GitHub Pages` workflow has not run. CI green | — |
| What that means | Pages is enabled with **Source = Deploy from a branch**. That publishes the raw repo through Jekyll, not the built `frontend/dist` | Source → **GitHub Actions** (H1), then run our deploy workflow (H4) |
| Pages custom domain | `turaniha26.github.io/turanweb/` → 301 → `turanteam.tr`, so the domain is set to the **apex** | Change it to `preview.turanteam.tr` |
| `turanteam.tr` today | Serves "Sitemiz yapım aşamasındadır" from a non-GitHub origin behind Cloudflare | Keep untouched; this confirms the apex must not go to Pages now |

The guide's error table gained the two new symptoms.

GitHub itself committed a root `CNAME` file containing `turanteam.tr` to **both** `özgürünkurabiyedeposu` (`86b6b08`) and `main` (`349cc59`), authored by `turaniha26`, when the custom domain was saved in branch-deploy mode. This is the only change on `main` since the first commit; Claude did not touch `main`.
- In GitHub Actions mode, the root `CNAME` is not used; `frontend/public/CNAME` (`preview.turanteam.tr`) is.
- After the team switches Source to GitHub Actions and sets the domain to `preview.turanteam.tr`, the root `CNAME` can be deleted from the work branch. Left in place for now, so the team's ongoing setup is not disturbed.

### 2026-12-07 — DNS check and setup guide

| Check | Result |
|---|---|
| Cloudflare authoritative answer for `preview.turanteam.tr` | Proxied `A` records 104.21.10.46 / 172.67.189.238, the same as the apex. No `CNAME` to `turaniha26.github.io` yet, so H3 is not effective |
| `https://preview.turanteam.tr` | Still Cloudflare 525 |
| GitHub Pages custom domain | The team entered **`turanteam.tr`** (apex). It must be **`preview.turanteam.tr`** (decision 2, `public/CNAME`); the apex stays reserved for the phase 2 VPS and currently points elsewhere |
| Deploy workflow | Not run yet |

Added `docs/guide/DNS-VE-YAYIN-REHBERI.md`: a click-by-click Turkish guide covering every GitHub/Cloudflare screen and field, DNS only, TXT domain verification and common errors. It is linked from `README.md`, `docs/README.md` and `HUMAN-TASKS.md` (H0 added as a recommended item).

### 2026-12-05 — Front-door README for non-technical members

- The root `README.md` was rewritten in Turkish with emoji markers. It has:
  - a 🧭 "what do you want to do?" table: one-click GitHub web **upload** links (`/upload/<branch>/<folder>`) and **edit** links (`/edit/<branch>/<file>`) to the work branch, so no install is needed;
  - a coloured folder map (🟢🟡🔴 touch level);
  - copy-paste content examples with a field table, file-size limits and "never do" rules;
  - developer setup in a collapsed section.
- `docs/README.md` paths became clickable.
- The beginner guide gained a "no install" path.
- `CONVENTIONS.md` records the README format and the clickable-links rule.

### 2026-12-05 — Tasks sorted by priority

- `docs/project/HUMAN-TASKS.md` is now ordered by priority, P0 urgent to P3 later. IDs are unchanged.
- H22 (KVKK consent) moved before H10 (team photos), because the members are minors.
- H27 (role assignment) moved up, since every task needs an owner.
- `docs/project/ROADMAP.md` has a new "Priority order" table that merges human (H) and Claude (C1–C9) tasks with their dependencies.

### 2026-12-05 — Final checks before launch

Full results in plain Turkish: `docs/guide/TEST-RAPORU.md`.

| Check | Result |
|---|---|
| `npm run check` | Pass (lint 0, typecheck 0, content 4/4, hero 0 / 2 MB, build, sitemap 10 URLs) |
| CI, last 3 runs | Pass |
| Routes in headless Chrome | 9/9 correct (TR, EN, 404 for unknown project and unknown path), correct `lang` and title |
| Screenshots 360 / 768 / 1280 / 1920 | No overflow; Turkish glyphs render |
| Lighthouse desktop (3 routes, median of 3) | Performance 100, Accessibility 100, Best practices 100, SEO 100 |
| Lighthouse mobile (3 routes, median of 3) | Performance 82–85 (TBT 374–580 ms), Accessibility 100, Best practices 100, SEO 100 |
| `npm audit --omit=dev` | 0 vulnerabilities |

Fixed during the checks: `frontend/index.html` had lost its `<link rel="icon">` while the template was cleaned, so the browser requested `/favicon.ico` (404) and best practices scored 96. The link is restored, and the score is now 100.

Still open (human): Pages source (H1), Cloudflare DNS only (H3), first deploy (H4).

### 2026-12-05 — Beginner documentation and convention check

- New `docs/guide/` (Turkish, for apprentices and non-technical members): `BASLANGIC-REHBERI.md` (concepts, setup, adding content, what never to do, troubleshooting) and `DOSYA-REHBERI.md` (every file with a "touch level" 🟢🟡🔴).
- Every `.ts`, `.tsx` and `.css` source file now starts with a one-line plain-English explanation.
- Folder READMEs added: `design/`, `scripts/`, `frontend/`, `packages/shared/`.
- Convention check:
  - `CLAUDE.md` and `PRODUCT.md` now open with a title and one purpose sentence.
  - `CONVENTIONS.md` gained rules for the `guide/` folder (Turkish, ASCII names), folder READMEs, header comments, `hooks.ts` for a set of hooks, and no README in `public/`.
  - All other files already matched the conventions.

### 2026-12-05 — Docs reorganized, naming conventions

| Before | After |
|---|---|
| `docs/ROADMAP.md`, `docs/HUMAN-TASKS.md` | `docs/project/` |
| `docs/ARCHITECTURE.md`, `docs/REPO-MAP.md` | `docs/system/` |
| `docs/DESIGN.md`, `docs/PRODUCT.md`, `DESIGN-REFERENCES.md` (root) | `docs/design/` |
| `SKILLS.md` (root) | `docs/ai/` |
| `docs/HANDOFF.md` | `docs/archive/` |
| — | New: `docs/README.md` (index by role), `docs/system/CONVENTIONS.md` (naming and layout format) |

The root now holds only `README.md`, `CLAUDE.md` (tool requirement), the folders and config files. All references were updated. No code paths changed.

### 2026-12-05 — Planning docs

Added `docs/project/HUMAN-TASKS.md` (human-only tasks H1–H27), `docs/project/ROADMAP.md` (weeks 1–7: integration points and done criteria) and `docs/system/REPO-MAP.md` (every path and what it affects). `README.md` and `CLAUDE.md` link them.

### 2026-12-05 — CI fix and bundle trim

The first Lighthouse CI run failed. Reproduced locally with a downloaded Chrome:

| Problem | Fix |
|---|---|
| Chrome crashed at start (sandbox not allowed on Ubuntu 24 runners) | `lighthouserc.json` → `chromeFlags: --no-sandbox --headless=new` |
| Performance 0.76 (TBT 820 ms) | Zod removed from the browser bundle: static content is trusted because CI validates it; the API adapter and Zod load lazily in API mode only. All pages except Home are lazy route chunks. Main JS 496 → 403 kB (127 kB gzip). Performance is now 0.82–0.84 (3 runs) |
| Performance still < 0.90 | Lighthouse performance is a **warning** until week 4 (accessibility 1.00, SEO 1.00 and best practices 0.96 stay blocking or at target). Week 4 options: prerender the routes to static HTML (removes the JS-before-first-paint cost) and/or inline the critical CSS |
| Node 20 deprecation warning | `actions/checkout@v5`, `actions/setup-node@v5` |

Lighthouse now runs 3 times and takes the median.

### 2026-12-05 — SEO base, budgets, Lighthouse gate (pulled forward from weeks 3–4)

| Change | Detail | Where |
|---|---|---|
| Page meta | `useDocumentMeta(title, description)` now sets title, `<html lang>`, meta description, canonical, `hreflang` tr/en/x-default; TR/EN `meta.description` strings; static description in `index.html` for no-JS crawlers | `frontend/src/lib/seo/`, locales |
| Sitemap + robots | Generated after every build from the routes + `content/projects` slugs, both languages with `xhtml:link` alternates. `SITE_URL` env overrides the base (default `https://preview.turanteam.tr`) | `scripts/generate-sitemap.ts` → `dist/sitemap.xml`, `dist/robots.txt` |
| Media budget | `npm run check:budgets` fails if `public/media/hero/` > 2 MB; part of `npm run check` and CI | `scripts/check-budgets.ts` |
| Lighthouse CI | Runs on the built site in CI: performance ≥ 0.90 and accessibility ≥ 0.95 are errors; best practices and SEO ≥ 0.90 are warnings. No local dependency (`npx @lhci/cli`) | `lighthouserc.json`, `ci.yml` |

Repo status at this point:
- `CI` is green on every push.
- Pages is still not enabled (public API 404).
- `preview.turanteam.tr` returns Cloudflare 525 (record proxied; the team will switch it to DNS only).
- `/install-github-app` failed with "Couldn't access repository": the Claude GitHub App needs installing by a repo admin on GitHub, see the manual setup guide in the claude-code-action repository's `docs/setup.md`.
- `main` is untouched (still `db86c34 first commit`).

### 2026-12-05 — GitHub environment

| Change | Detail |
|---|---|
| `github-pages` environment | Deployment branches set to **No restriction** (so `özgürünkurabiyedeposu` can deploy) |
| Cloudflare | `preview` record still **proxied**; switching to DNS only is pending the team's access. Deploy waits for it |
| Pages source | Not yet visible through the public API (404). Confirm Settings → Pages → Source: **GitHub Actions** |
| CI | Second run on the branch also succeeded |

### 2026-12-05 — Environment: Node 24, CI, asset folders

| Change | Detail |
|---|---|
| Node | Node **v24.23.0** (npm 11.21.3) installed via nvm and set as the nvm default. `engines.node` raised to `>=24`. `npm run check` passes on 24 |
| CI | GitHub Actions enabled. First `CI` run on `özgürünkurabiyedeposu` **succeeded** |
| Pages | Not live yet: the Pages API returns 404 (Pages not enabled in repo settings), and `preview.turanteam.tr` returns Cloudflare **525** because the record is proxied (orange cloud). Fix: Settings → Pages → Source: GitHub Actions, set the Cloudflare record to DNS only, then run "Deploy preview" |
| Asset folders | `frontend/public/{brand, media/hero, images/projects, images/team, images/history, sponsors}` and `design/` (sources, not shipped), with `.gitkeep`. Upload guide in `README.md` |

### 2026-12-05 — Week 1 infrastructure

| Area | What exists | Where |
|---|---|---|
| Monorepo | npm workspaces: `frontend`, `packages/*`. `backend/` is a phase 2 placeholder, not a workspace yet | `package.json` |
| Root scripts | `dev`, `build`, `lint`, `typecheck`, `validate:content`, `check` (all four in a row) | `package.json` |
| Node | `.nvmrc` = 24 (engines later raised to `>=24`) | `.nvmrc` |
| Shared contract | Zod 4 schemas: `project`, `teamMember`, `historyEvent` (+ `source` field for the three-facts rule), `sponsor`, `meta`. Team schema has **no e-mail** (public repo) | `packages/shared/src/` |
| Content | Empty `index.json` per collection plus rules | `content/` |
| Validation | `npm run validate:content` parses every collection with the shared schemas | `scripts/validate-content.ts` |
| Frontend | React 19, Vite 8, TS 7, React Router 8, react-i18next, TanStack Query 5 | `frontend/` |
| Data layer | `DataSource` interface; `staticAdapter` (bundled JSON, validated in CI) and `apiAdapter` (phase 2, lazy-loaded with Zod); `VITE_DATA_MODE` switch; TanStack Query hooks | `frontend/src/lib/data/` |
| Routes | TR at `/`, EN at `/en`: home, projects, projects/:slug, team, history, sponsors, 404 | `frontend/src/app/router.tsx` |
| i18n | `common` namespace TR/EN; `useLocalized()` picks `_tr`/`_en` fields; `<html lang>` follows the route | `frontend/src/lib/i18n/` |
| Styles | `tokens.css` (colour roles, type scale, spacing, motion; light + dark), `reset.css` (`overflow-x: clip`, reduced motion), CSS Modules. Colours are placeholders: `TODO(brand)` | `frontend/src/styles/` |
| Fonts | Self-hosted via Fontsource, Latin + Latin Extended subsets only (Turkish coverage) | `global.css` |
| Accessibility base | Skip link, `:focus-visible`, landmark nav, language link with `hreflang` | `Layout.tsx` |
| Pages hosting | `public/CNAME` = `preview.turanteam.tr`; build copies `index.html` to `404.html` | `frontend/package.json` |
| CI | lint, typecheck, content validation, build, panel-leak check on every push/PR | `.github/workflows/ci.yml` |
| Deploy | Pages workflow, **manual trigger only** until the release branch is chosen | `.github/workflows/deploy-pages.yml` |
| Env | `.env.example`, `.env.production` (phase 1 values, no secrets) | `frontend/` |

Verified: `npm run check` passes (lint, typecheck, content validation, build). All routes return 200 from `vite preview`. No headless browser is installed on this machine, so there was no visual check (no design yet anyway).

Not done in week 1, still open:
- `react-hook-form` is installed only when the first form arrives.
- Brand palette and logo files (`TODO(brand)`).
- First real content entries (R4).
- GitHub Pages must be enabled in the repo settings (Source: GitHub Actions) and the Cloudflare record added.
- The JS bundle is ~150 kB gzip (Zod included); review it in week 4.
