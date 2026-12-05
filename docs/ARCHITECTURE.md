# TURAN UAV — System Architecture

Source: `docs/HANDOFF.md` (planning conversation, 5 Dec 2026). This file turns that conversation into the system's binding structure. Explanations are in Turkish elsewhere; code, file names and commit messages are in English.

Status: planning done, no product code yet. `site/` holds an empty Vite + React + TS scaffold. Step 1 of Week 1 moves it to `frontend/` (see § 9).

---

## 1. Product

| Part | Phase | What |
|---|---|---|
| Public site | 1 (weeks 1–4) | Home, Projects, Project detail, Team, History, Sponsors. TR + EN. |
| Member panel | 2 (weeks 5–7) | Invite-only login, agenda / calendar (.ics), read-only task board from Planka. |

Owner: the Turan İHA (UAV) Club of Hacı Şöhret Demiröz Science High School. Domain: `turanteam.tr`.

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
| 14 | Hero | Phase 1: pre-rendered video loop (WebM + MP4 + poster, < 2 MB). Real 3D (R3F) in phase 2 — open (§ 10) |
| 15 | Scope | Phase 1 = public site only |
| 16 | Language | TypeScript everywhere, no plain JS |
| 17 | Git / CI | GitHub + GitHub Actions |

---

## 3. Repository layout (target)

```
turanweb/
├── .github/workflows/      ci.yml, deploy-pages.yml
├── frontend/               Vite + React + TS
│   ├── src/
│   │   ├── app/            router, providers (QueryClient, i18n)
│   │   ├── pages/          Home, Projects, ProjectDetail, Team, History, Sponsors, NotFound
│   │   ├── components/     shared local UI (Button, Link, Section, LangSwitch…)
│   │   ├── features/       hero, project-grid, team-strip, timeline, sponsor-list
│   │   ├── lib/
│   │   │   ├── data/       index.ts (mode switch), static.ts, api.ts
│   │   │   ├── i18n/       config + locales/{tr,en}/*.json
│   │   │   └── seo/        meta, hreflang, sitemap helpers
│   │   └── styles/         tokens.css, reset.css, global.css
│   └── public/             favicon, og images, CNAME
├── backend/                Express 5 + Prisma (phase 2; empty shell in phase 1)
│   ├── src/{routes,services,middleware,lib}/
│   └── prisma/{schema.prisma,migrations/,seed.ts}
├── packages/shared/        Zod schemas + inferred types
│   └── src/{projects,team,history,sponsors,agenda,auth,meta}.ts
├── content/                real content as JSON/MD, validated in CI
│   └── {projects,team,history,sponsors}/
├── docs/                   ARCHITECTURE.md, HANDOFF.md, PRODUCT.md, DESIGN.md
├── CLAUDE.md, SKILLS.md, DESIGN-REFERENCES.md
└── package.json            "workspaces": ["frontend", "backend", "packages/*"]
```

Dependency rule: `frontend` and `backend` depend on `packages/shared`. Neither depends on the other. `content/` depends on nothing and is validated by `shared`.

---

## 4. Runtime layers

```
Browser
  ├─ Phase 1 (GitHub Pages):  React → content/*.json (bundled at build time)
  └─ Phase 2 (VPS):           React → nginx → /api → Express → Prisma → Postgres
                                                     └─ Planka API (read-only, 60 s cache)
```

### 4.1 Data layer: one interface, two modes

The most important architectural decision. Components never know which mode they run in.

```ts
// frontend/src/lib/data/index.ts
export const data: DataSource =
  import.meta.env.VITE_DATA_MODE === 'api' ? apiAdapter : staticAdapter;

// both adapters implement:
interface DataSource {
  projects(): Promise<Project[]>;
  project(slug: string): Promise<Project>;
  team(): Promise<TeamMember[]>;
  history(): Promise<HistoryEvent[]>;
  sponsors(): Promise<Sponsor[]>;
  meta(): Promise<Meta>;
}
```

- Both adapters return values parsed by the same Zod schema.
- Pages call them through TanStack Query hooks (`useProjects()`, …), so caching and loading states are identical in both modes.
- Moving from Pages to the VPS is an environment-variable change, not a rewrite.

### 4.2 Environment variables

| Variable | Phase 1 (Pages) | Phase 2 (VPS) |
|---|---|---|
| `VITE_DATA_MODE` | `static` | `api` |
| `VITE_API_URL` | empty | empty (same origin, nginx proxies `/api`) |
| `VITE_ENABLE_PANEL` | `false` | `true` |

When `VITE_ENABLE_PANEL=false`, panel routes are not in the bundle: lazy import behind the flag, removed as dead code at build time.

---

## 5. Data model

Each text field exists as `_tr` / `_en`; there is no translations table. Full Prisma schema: `docs/HANDOFF.md` § 5.

| Model | Key fields | Phase |
|---|---|---|
| `Project` | slug, title/summary/body TR+EN, year, status (`concept`, `prototype`, `flight-tested`), tags[], links {youtube, github, pdf}, coverImage, plankaBoardId, sort, published | 1 (as JSON) |
| `TeamMember` | slug, name, role TR+EN, bio TR+EN, photoUrl, links, sort, active | 1 |
| `HistoryEvent` | date, title/body TR+EN, imageUrl, sort | 1 |
| `Sponsor` | name, logoUrl, url, tier (`platinum`, `gold`, `silver`, `supporter`), sort | 1 |
| `User` | email, passwordHash (argon2id), name, role (`ADMIN`, `LEAD`, `MEMBER`), plankaUserId | 2 |
| `Session` | id (256-bit random, in cookie), userId, expiresAt, userAgent, ip | 2 |
| `Invite` | email, tokenHash (never the token), role, expiresAt, usedAt, createdBy | 2 |
| `TaskListMap` | plankaListId → status (`todo`, `doing`, `review`, `done`) + labels | 2 |

There is deliberately no `Task` table: tasks live in Planka.

In phase 1 the same shapes live as JSON files in `content/`. CI parses every file with the `shared` schema and fails the build on a mismatch.

---

## 6. API contract (phase 2)

| Group | Endpoints |
|---|---|
| Public | `GET /api/projects`, `/api/projects/:slug`, `/api/team`, `/api/history`, `/api/sponsors`, `/api/meta` |
| Auth | `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST /api/auth/accept-invite` |
| Panel | `GET /api/agenda?from=&to=`, `GET /api/tasks?boardId=` (Planka, 60 s cache), `GET /api/agenda.ics` |
| Admin | `POST /api/admin/invites` (link shown once), `DELETE /api/admin/invites/:id`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/role` |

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

1. **Decisions first.** `docs/PRODUCT.md` (audience, purpose, constraints) and `docs/DESIGN.md` (type scale, color roles, spacing rhythm, motion rules, bans) are written before the hero. They are the source for every visual decision; if a decision is missing, add it there and do not invent it in code.
2. **Three facts rule.** Every page carries at least 3 verifiable facts (date, measurement, competition result, flight time). Every image is the team's own or has a documented license. No number is published without a source.
3. **Missing content** is marked `TODO(content): …`, never invented.
4. **Banned:**
   - purple or indigo gradients, gradient text;
   - rounded-plus-shadow on everything;
   - a centered hero with three icon cards;
   - Inter on its own;
   - decorative 01/02/03 numbering;
   - stock photos, invented stats, empty marketing phrases.
5. **Fonts:** not chosen yet. The proposal is Space Grotesk (display) + IBM Plex Sans (body) + JetBrains Mono (figures only), but Space Grotesk is a known cliché, so either justify it in `DESIGN.md` or pick an alternative (§ 10). Every candidate must pass the Turkish glyph test `Iğdır Şişli Öğün İstanbul ıığşçöü`.
6. **Hero video:**
   - `hero.webm` (VP9) + `hero.mp4` (H.264) + `hero-poster.avif`, < 2 MB in total;
   - `muted playsinline loop preload="metadata"`;
   - poster only under `prefers-reduced-motion` and on mobile.
7. **Interaction ideas** from `DESIGN-REFERENCES.md` (boot-log intro, mission-control tone) are allowed only as one signature moment, short, skippable and off under reduced motion.
8. **Breakpoints** to verify: 360 / 768 / 1280 / 1920.

---

## 8. Hosting and deployment

| | Phase 1 | Phase 2 |
|---|---|---|
| Host | GitHub Pages | VPS (4 GB RAM, 2 vCPU, nginx, Docker) |
| URL | `preview.turanteam.tr` (CNAME → GitHub Pages) | `turanteam.tr`; `preview.` stays as staging |
| Base path | `/` (thanks to the subdomain) | `/` |
| Serves | static site | static site + `/api` proxy + Postgres + backend containers |

Pages specifics:
- Copy `dist/index.html` to `dist/404.html` for the SPA fallback.
- `public/CNAME` holds the subdomain.
- No custom headers on Pages; CSP and security headers live in nginx in phase 2.
- Videos are hosted on YouTube (Pages has a 1 GB size limit).

Free Pages requires a **public** repo. Therefore nothing personal goes in `content/` (no member e-mails, no invite data), `.env*` is gitignored and secret scanning is on.

VPS cut-over:
- DNS apex → VPS.
- Set `VITE_DATA_MODE=api` and `VITE_ENABLE_PANEL=true`.
- `docker compose up` for backend + Postgres.
- nginx: `try_files $uri /index.html` and proxy `/api`.
- Add an SSH deploy step to the workflow.
- Nightly `pg_dump`.

---

## 9. CI and quality gates

`ci.yml` runs on every push to a branch and every PR:

1. `npm ci`
2. Lint (oxlint) and typecheck (`tsc -b`) across all workspaces
3. Validate `content/**` against the `shared` Zod schemas
4. `npm run build -w frontend`; fail if any `VITE_ENABLE_PANEL=false` build contains panel code
5. Size budget: hero media < 2 MB; JS budget set in week 4
6. Anti-slop gate on `dist/` (week 4)
7. Lighthouse CI: performance ≥ 90, accessibility ≥ 95; axe-core checks (week 4)

`deploy-pages.yml` runs the build with phase 1 env, copies `404.html` and publishes to Pages. It is triggered from the release branch the team picks; per the repo rule, never from `main` without the team's approval.

---

## 10. Open decisions (ask before writing code)

| # | Question | Known so far |
|---|---|---|
| 1 | GitHub org/repo name, public? | Currently `turaniha26/turanweb`; Pages needs public |
| 2 | Subdomain | `preview.turanteam.tr` proposed |
| 3 | Who manages DNS (Cloudflare or registrar)? | — |
| 4 | Planka: version, board IDs, API token owner, list → status mapping | phase 2 |
| 5 | Who fills roles R1 to R4? | Use codes until named; never invent names |
| 6 | Font: keep Space Grotesk with a reason, or an alternative? | — |
| 7 | Hero: video in phase 1 (recommended) or real 3D? | — |
| 8 | Which art-direction tool runs the hero: Hallmark custom, Taste, Impeccable only? | All are installed; use one (§ 11) |
| 9 | Real sponsors, or a "supporters" section? | — |

---

## 11. Toolchain

Rule: at most one tool per layer. Two direction tools give conflicting instructions, and the page drifts back to the average look.

| Layer | Question | Installed now | Handoff plan |
|---|---|---|---|
| A. Direction | What should the page be? | Impeccable, Hallmark, Taste, Superdesign | Impeccable core + one of Hallmark (custom) or Taste |
| B. Gate | Is the output slop? | Hallmark `sloplint` | Gesso anti-slop in CI (not installed) |
| C. Craft | Are the details right? | taste-motion, taste-accessibility, taste-web-performance | Emil Kowalski motion skills, Lighthouse (not installed) |

Differences between the handoff plan and this machine (to resolve with the team):
- The handoff marks Superdesign as **skip** because it needs an external account. It is installed but should not be used for this project unless the team changes that.
- Gesso and the Emil Kowalski skills are not installed. Hallmark's `sloplint` can serve as the gate until CI is set up.
- Node is v22.23.5 locally; the decision is Node 24. Add `"engines": { "node": ">=24" }` and an `.nvmrc` and upgrade before backend work. The frontend builds on 22.
- The current scaffold uses Vite 8, React 19, TypeScript 7 and oxlint. Keep oxlint as the linter, so ESLint is not an extra dependency.

---

## 12. Roles and plan

Roles: **R1** infrastructure (repo, CI, deploy, DNS, Docker) · **R2** interface (React, routing, data layer) · **R3** design (tokens, `DESIGN.md`, Illustrator assets, hero) · **R4** content (TR/EN copy, `content/*.json`, photos).

Order of work: repo/CI → tokens + `DESIGN.md` → data adapter → hero → pages → quality gate → launch. The design system must be done before the hero, or the hero is built twice.

**Phase 1:**

| Week | Focus | Done when |
|---|---|---|
| 1 | Workspaces skeleton, CI, Router + i18n, data adapter, `tokens.css`, `PRODUCT.md` + `DESIGN.md`, content schema + first real entries | CI green; `npm run dev` shows routes in TR/EN with static data |
| 2 | Hero video + component, home page sections, all TR copy + EN | Hero < 2 MB, reduced-motion works, Impeccable critique fixed |
| 3 | All content pages, language switch + `hreflang`, responsive pass, Pages deploy | Every route works at 360 / 768 / 1280 / 1920 on `preview.` |
| 4 | Anti-slop gate, Lighthouse CI, axe-core, SEO (sitemap, OG, meta), polish, three-facts check | Gates pass in CI; site live on `preview.turanteam.tr` |

**Phase 2 (weeks 5–7):**
- Postgres + backend containers, nginx.
- Login, invites, sessions.
- Agenda + `.ics`, read-only Planka board.
- Backups and basic monitoring.
- DNS switch.

Detailed checklist: `docs/HANDOFF.md` § 10.

---

## 13. Risks

| Risk | Mitigation |
|---|---|
| Content arrives late (highest impact) | Collect real content in week 1. Placeholders only as `TODO(content)`. The club's Instagram is the main source |
| Hero video gets too large | 2 MB budget enforced in CI |
| Team gets stuck on TypeScript | 2-hour onboarding in week 1, lenient on `any` at first |
| Too many skills give conflicting instructions | One tool per layer (§ 11) |
| Panel leaks into phase 1 | `VITE_ENABLE_PANEL=false` plus a CI check |
| Secrets leak into the public repo | `.env*` gitignored, no personal data in `content/`, secret scanning on |
| Planka API changes | Adapter + cache; the UI never calls Planka directly |
