# Roadmap

How the remaining weeks are built, how each step plugs into what already exists, and how we know it is done. Human-only steps are referenced by their ID in `docs/project/HUMAN-TASKS.md` (H1…H27). Binding decisions: `docs/system/ARCHITECTURE.md`.

Every step follows the same loop:

```
branch özgürünkurabiyedeposu → change → npm run check → commit → push → CI green
→ (deploy preview) → log in ARCHITECTURE.md § 14 → tick HUMAN-TASKS.md / this file
```

---

## Where we are (2026-12-05)

| Done | Not done |
|---|---|
| Monorepo, shared Zod contract, content validation | Real content (H9–H12) |
| Data layer (static/API), TanStack Query hooks | Brand colours and logo (H7, H8) |
| Routes TR `/` and EN `/en`, i18n, 404 | Any visual design (on purpose) |
| Tokens, reset, fonts, base accessibility | Hero video (H13) |
| SEO meta, hreflang, sitemap, robots | Pages live (H1, H3, H4) |
| CI: lint, typecheck, content, media budget, build, panel leak, Lighthouse | Performance ≥ 0.90 (currently 0.82–0.84, warning only) |

---

## Week 1 — close-out

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 1.1 Preview launch | `deploy-pages.yml`, `public/CNAME` | H1, H3, H4, then Claude verifies | `https://preview.turanteam.tr` serves `/`, `/en`, `/projects` and the 404 page with HTTPS |
| 1.2 Brand in tokens | `tokens.css` colour roles, `docs/design/DESIGN.md` § Colour | H7 → Claude | No `TODO(brand)` left; AA contrast verified in light and dark |
| 1.3 First content | `content/*/index.json`, validated by `validate:content` | H9–H11 → Claude reviews | At least 3 projects, 4 members, 5 history events, all sourced; CI green |

## Week 2 — design direction, hero and home

Tools (see `docs/system/ARCHITECTURE.md` § 11): `brutalist-industrial` pack for the system, Hallmark in custom mode for the hero, Impeccable for critique.

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 2.1 Design system pass | `docs/design/DESIGN.md`, `tokens.css`: grid, type scale, signal colour | Claude (design-taste + brutalist-industrial), R3 approves | `docs/design/DESIGN.md` has no open item except the hero |
| 2.2 Hero component | New `frontend/src/features/hero/` (`Hero.tsx` + `.module.css`), used by `pages/Home.tsx`; sources from `public/media/hero/` | Claude, with H13 | WebM/MP4 + poster, `muted playsinline loop`; poster only on mobile and under reduced motion; headline + one action visible at 1280×800; budget check passes |
| 2.3 Home sections | New `features/{project-grid,team-strip,sponsor-list}/` using `useProjects/useTeam/useSponsors` | Claude | Each section renders real data or the "on its way" state, never fake items |
| 2.4 Copy | `locales/{tr,en}/common.json`, a namespace per page if it grows (`home.json`, …) | H12 → Claude | No hard-coded UI text in components |
| 2.5 Review | Impeccable `critique` on the hero; Hallmark `sloplint` | Claude | Every Floor finding fixed; H17 feedback collected |

## Week 3 — content pages, language, responsive

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 3.1 Projects list + detail | `pages/Projects.tsx`, `ProjectDetail.tsx`, project `links`, YouTube embeds via `youtube-nocookie.com` (lazy, click-to-load) | Claude | Specs, status, year and media per project; bad slug → 404 |
| 3.2 Team, History, Sponsors | `pages/Team.tsx`, `History.tsx`, `Sponsors.tsx` | Claude | Team grouped by discipline; history as a dated timeline with sources; sponsors by tier |
| 3.3 Language switch polish | `Layout.tsx`, `paths.ts`, `useDocumentMeta` | Claude | Switching keeps the same page; every string translated; `lang` correct |
| 3.4 Responsive pass | All `*.module.css`, tokens | Claude | Checked at 360 / 768 / 1280 / 1920 with screenshots (headless Chrome) |
| 3.5 Optional signature | Boot-log intro or countdown (`docs/design/DESIGN-REFERENCES.md`) | Claude, if R3 approves | ≤ 1.5 s, skippable, once per session, off under reduced motion |
| 3.6 Deploy on every push? | `deploy-pages.yml` trigger | Team decides (H21) | Trigger documented in ARCHITECTURE § 9 |

## Week 4 — quality gates and launch

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 4.1 Performance ≥ 0.90 | Prerender every route to static HTML at build (script in `scripts/`, run after `vite build`); inline critical CSS | Claude | Lighthouse performance is **blocking** again in `lighthouserc.json` and passes |
| 4.2 Accessibility tests | axe-core against the built pages in CI (headless Chrome is already on the runner) | Claude | 0 serious/critical violations on all routes |
| 4.3 Anti-slop gate | Hallmark `sloplint --render` on the built pages; Gesso optional | Claude | 0 FAIL; Reflex items fixed or waived with a reason |
| 4.4 Social previews | OG/Twitter meta in `useDocumentMeta`, OG images in `public/og/` | Claude + R3 | Links show a correct card when shared |
| 4.5 JS budget | `check-budgets.ts` adds a main-bundle limit | Claude | Limit set and enforced in CI |
| 4.6 Human checks | H18–H20, H22 | Team | All ticked |
| 4.7 Launch preview | `deploy-pages.yml` | H4 | `preview.turanteam.tr` final; announced on Instagram |

## Phase 2 — weeks 5–7: member panel

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 5.1 Backend workspace | `backend/` added to root `workspaces`; Express 5 + Prisma; imports `@turan/shared` | Claude | `npm run dev -w backend` serves `/api/projects` from Postgres |
| 5.2 Database | `backend/prisma/schema.prisma` (models in ARCHITECTURE § 5), seed from `content/` | Claude | Migration + seed run in Docker locally |
| 5.3 Docker + nginx | `docker-compose.yml` (backend, Postgres), nginx `/api` proxy + SPA fallback | Claude + H23 | Containers run on the VPS |
| 5.4 Switch data mode | `VITE_DATA_MODE=api`; no React code changes (the adapter does it) | Claude | Same pages, data from the API |
| 5.5 Auth + invites | `/api/auth/*`, `/api/admin/invites`, sessions table, argon2id, rate limits | Claude | Invite → accept → login → logout works; cookie flags verified |
| 5.6 Panel UI | New `frontend/src/features/panel/` lazy-loaded only when `VITE_ENABLE_PANEL=true` | Claude | Panel code absent from phase 1 builds (CI check) |
| 5.7 Agenda + .ics | `/api/agenda`, `/api/agenda.ics` | Claude | Calendar subscribes in Google/Apple Calendar |
| 5.8 Planka read-only | `backend/src/services/planka.ts`, 60 s cache, `TaskListMap` | Claude + H24 | Tasks show with deep links; token only in server env |
| 5.9 Ops | Nightly `pg_dump`, SSH deploy step in a workflow, H25 DNS cut-over | Claude + R1 | Backup restore tested once; `turanteam.tr` on the VPS, `preview.` stays |

---

## Risks to watch

| Risk | Early sign | Response |
|---|---|---|
| Content late (H9–H12) | Week 2 starts with empty `content/` | Build against the empty states; do not invent; escalate to the club |
| Hero video late or too large (H13) | No file by mid-week 2 | Ship with the poster image; CI blocks anything over 2 MB |
| Performance stuck below 0.90 | Week 4.1 does not reach target | Prerendering is the planned fix; keep the warning until it passes, never fake the score |
| Design drift | Two direction tools used on one task | One tool per layer (ARCHITECTURE § 11) |
| Secret in the repo | Anything that looks like a token in a diff | Remove it, rotate the secret, log it |
