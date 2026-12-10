# Roadmap

How the remaining weeks are built, how each step plugs into what already exists, and how we know it is done. Roles: R1 Özgür Kağan Üstün · R2 Muhammet Slek · R3 Şevval Yıldız · R4 Feryal Ceylin Erten. Human-only steps are referenced by their ID in `docs/project/HUMAN-TASKS.md` (H1…H41). The overall order is in **Priority order** below. Binding decisions: `docs/system/ARCHITECTURE.md`.

Every step follows the same loop:

```
branch main → change → npm run check → commit → push → CI green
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

## Priority order: everything left, people and Claude

One list for the whole team. Do the top first. **H…** are human tasks (`docs/project/HUMAN-TASKS.md`); **C…** are Claude's tasks, which start once the step before them is done.

| # | Priority | Task | Who | Waits for |
|---|---|---|---|---|
| 1 | ✅ | H1 Turn on GitHub Pages | R1 | — |
| 2 | ✅ | H3 Cloudflare `preview` → DNS only | R1 | Cloudflare access |
| 3 | ✅ | H4 First deploy, then H5 Enforce HTTPS | R1 | 1, 2 |
| 4 | ✅ | C1 Verify the live preview, update `TEST-RAPORU.md` (done 2026-12-07) | Claude | 3 |
| 5 | ✅ | H27 Assign roles: R1 Özgür Kağan Üstün, R2 Muhammet Slek, R3 Şevval Yıldız, R4 Feryal Ceylin Erten | Club | — |
| 6 | 🟠 P1 | H7 Brand colours, H8 logo | R3 | — |
| 7 | 🟠 P1 | C2 Brand into tokens + contrast check (step 1.2) | Claude | 6 |
| 8 | 🟠 P1 | H22 KVKK consent, then H9–H11 first content, H12 copy | Advisor, R4 | — |
| 9 | 🟠 P1 | C3 Review and load content (step 1.3) | Claude | 8 |
| 10 | 🟠 P1 | C4 Design system pass (step 2.1) | Claude, R3 approves | 7 |
| 11 | 🟠 P1 | H13 Hero video | R3 | 10 (so it matches the design) |
| 12 | 🟠 P1 | C5 Hero + home sections + review (steps 2.2–2.5) | Claude | 9, 10, 11 |
| 13 | ✖️ | ~~H15 How students join~~: closed, members are selected by the club | — | — |
| 14 | 🟡 P2 | H17 Approve the design direction | Team | 12 |
| 15 | 🟡 P2 | C6 Content pages, language polish, responsive pass (week 3) | Claude | 14 |
| 16 | 🟡 P2 | C7 Performance ≥ 90 with prerendering (step 4.1). **In progress:** prerender done 2026-12-10 (mobile 84–97); JS trim still open | Claude | 15 |
| 17 | 🟡 P2 | C8 axe tests, anti-slop gate, OG cards, JS budget (steps 4.2–4.5) | Claude | 15 |
| 18 | 🟡 P2 | H14 YouTube videos, H19 three facts check, H18 proofreading | R4 | 15 |
| 19 | 🟡 P2 | H20a + H20 Test on the live site and on real phones | Team | 16, 17 |
| 20 | 🟡 P2 | H21 Choose the release branch → launch (step 4.7) | R1 + team | 19 |
| 21 | 🟢 P3 | H16 Sponsors, when ready | R4 | — |
| 22 | ⏸ on hold (VPS to be discussed) | Phase 2: H23 VPS, H24 Planka, then C9 backend/panel (steps 5.1–5.9), H26 admin, H25 DNS cut-over | R1, Claude | 20 |
| 23 | 🟢 P3 | H6 Claude GitHub App (optional) | R1 | — |
| 24 | 🟡 P2 | H31 sponsorship deck, H32 results → C10 site additions (steps 3.7–3.9) | R4, Claude | 15 |
| 25 | 🟢 P3 | H35 roles, H37 KVKK rules for member data | R1, advisor | before 22 |
| 26 | 🟢 P3 | C11 panel content management (steps 5.10–5.13) | Claude | 22 |
| 27 | 🟢 P3 | H38 choose first member apps → C12 member apps, first wave (steps 6.1–6.3) | Team, Claude | 26 |
| 28 | 🟢 P3 | H39–H41 → C13 member apps, second wave (steps 6.4–6.8) | Leads, Claude | 27 |

Rows 1–4 and 5–13 can run in parallel: content and brand work does not have to wait for the deploy.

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
| 3.6 Deploy on every push ✅ | `deploy-pages.yml` trigger | Decided 2026-12-09 (H21) | Every push to `main` deploys the preview (moved from `özgürünkurabiyedeposu` on 2026-12-10) |

### Phase 1+ — site additions (weeks 3–4, static, no server)

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 3.7 Results ledger | `content/history/` (`source` link required), Home "Sonuçlar" table, History page | Claude + H32 | Every result has year, competition, placement and an official link |
| 3.8 Sponsorship page + PDF | `pages/Sponsors.tsx`, `public/files/` | Claude + H31 | Tiers, "why support us" (real outcomes only), download link, contact |
| 3.9 News / blog | New `content/news/` + `newsPost` schema in `packages/shared`, `pages/News.tsx`, `NewsPost.tsx`, sitemap | Claude + H35 | List + detail pages in TR/EN; dates; category tags |
| 3.10 Countdown (⏸ shelved 2026-12-09: no competition planned) | Small component on Home, data in `content/meta` | Claude + H33 | Shows the next competition; hides itself after the date |
| 3.11 Press (optional) | `content/press/` list on History or Sponsors | Claude + H34 | Each item links to the source |

## Week 4 — quality gates and launch

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 4.1 Performance ≥ 0.90 and real 200s | Prerender every route to static HTML at build (script in `scripts/`, run after `vite build`); inline critical CSS. This also stops GitHub Pages from answering deep links like `/projects` with status 404 | Claude | Lighthouse performance is **blocking** again in `lighthouserc.json` and passes; every route returns 200 |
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
| 5.3 Docker + nginx | `docker-compose.yml` (backend, Postgres), nginx `/api` proxy + SPA fallback | Claude + H23 | Decisions first: `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md` (proxy may be the existing Caddy) | Containers run on the VPS |
| 5.4 Switch data mode | `VITE_DATA_MODE=api`; no React code changes (the adapter does it) | Claude | Same pages, data from the API |
| 5.5 Auth + invites | `/api/auth/*`, `/api/admin/invites`, sessions table, argon2id, rate limits | Claude | Invite → accept → login → logout works; cookie flags verified |
| 5.6 Panel UI | New `frontend/src/features/panel/` lazy-loaded only when `VITE_ENABLE_PANEL=true` | Claude | Panel code absent from phase 1 builds (CI check) |
| 5.7 Agenda + .ics | `/api/agenda`, `/api/agenda.ics` | Claude | Calendar subscribes in Google/Apple Calendar |
| 5.8 Planka read-only | `backend/src/services/planka.ts`, 60 s cache, `TaskListMap` | Claude + H24 | Tasks show with deep links; token only in server env |
| 5.9 Ops | Nightly `pg_dump`, SSH deploy step in a workflow, H25 DNS cut-over | Claude + R1 | Backup restore tested once; `turanteam.tr` on the VPS, `preview.` stays |

### Phase 2 — panel content management (week 8)

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 5.10 Roles and permissions | `User.role` (admin, advisor, lead, member, alumni) + department; route guards in the API | Claude + H36 | Each API route checks role; tests for allow/deny |
| 5.11 Content editor | Panel forms for projects, members, alumni, results, sponsors, news; the same Zod schemas validate | Claude | Editing in the panel replaces editing JSON; the public site reads the API |
| 5.12 Media library | Upload → resize → WebP/AVIF; "photo consent recorded" checkbox per person | Claude + H37 | Images under the size budget; no photo of a member without consent |
| 5.13 Draft → approve → publish, audit log | `status` on content, `AuditLog` table | Claude | A lead approves; every change is logged with who and when |

## Phase 3 — member apps (weeks 9+)

Signed-in members only, inside the panel (`frontend/src/features/panel/`), never in the public build. Order set by H38; recommended order below.

| Step | App | What it does | Data | Who |
|---|---|---|---|---|
| 6.1 | **Tasks** | Department boards from Planka; "assigned to me" view | Planka read-only (step 5.8) | Claude + H24 |
| 6.2 | **Announcements** | Management → whole team or one department; read receipts optional | `Announcement` table | Claude |
| 6.3 | **Calendar** | Meetings, workshop hours, competition deadlines; `.ics` feed | `Event` table (extends step 5.7) | Claude |
| 6.4 | **Inventory** | Parts: name, quantity, location, who has it, condition; check out / return | `Item`, `Loan` tables | Claude + H39 |
| 6.5 | **Flight and test log** | Date, aircraft, pilot, duration, weather, issues, files | `FlightLog` table, files in media library | Claude |
| 6.6 | **Knowledge base** | Assembly guides, software setup, rules; search; per department | `Doc` table (Markdown) | Claude + H40 |
| 6.7 | **Attendance** | Workshop and meeting attendance; report for the advisor | `Attendance` table | Claude |
| 6.8 | **Alumni network** | Alumni who opted in; mentoring volunteers | `User.role = alumni` + consent flags | Claude + H41 |

Rules for every member app: KVKK rules from H37 apply; no phone numbers or addresses of minors; every list has an empty state; TR + EN; keyboard accessible; role checks on the server, not only in the UI.

---

## Risks to watch

| Risk | Early sign | Response |
|---|---|---|
| Content late (H9–H12) | Week 2 starts with empty `content/` | Build against the empty states; do not invent; escalate to the club |
| Hero video late or too large (H13) | No file by mid-week 2 | Ship with the poster image; CI blocks anything over 2 MB |
| Performance stuck below 0.90 | Week 4.1 does not reach target | Prerendering is the planned fix; keep the warning until it passes, never fake the score |
| Design drift | Two direction tools used on one task | One tool per layer (ARCHITECTURE § 11) |
| Secret in the repo | Anything that looks like a token in a diff | Remove it, rotate the secret, log it |
