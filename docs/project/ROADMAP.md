# Roadmap

How the remaining weeks are built, how each step plugs into what already exists, and how we know it is done. Roles: R1 Özgür Kağan Üstün · R2 Muhammet Slek · R3 Şevval Yıldız · R4 Feryal Ceylin Erten. Human-only steps are referenced by their ID in `docs/project/HUMAN-TASKS.md` (H0…H48). The overall order is in **Priority order** below. Binding decisions: `docs/system/ARCHITECTURE.md`.

Every step follows the same loop:

```
branch main → change → npm run check (+ check:browser for layout or behaviour) → commit → push
→ CI green → published on the preview → log in ARCHITECTURE.md § 14 → tick HUMAN-TASKS.md / this file
```

Weeks are counted from the start on 5 December 2026: week 1 = 5–11 December, week 2 = 12–18, week 3 = 19–25, week 4 = 26 December–1 January (to be confirmed by the team). Phases 2 and 3 have no dates until the server question is decided (H23).

---

## Where we are (2026-12-30)

| Done | Not done |
|---|---|
| Online at `https://preview.turanteam.tr` with HTTPS (H1–H5) | Consent for names and photos (H22), then team members and photos (H10, H30) |
| Brand colours, logo, light and dark theme (H7, H8), design of all pages | History events (H11) |
| 22 prerendered pages: five pages and six projects, each in TR and EN | Hero video with poster (H13); workshop, team and more project photos (H48) |
| Page texts, six projects (three with a photo), three sponsors with logos | Official contact and deck for sponsors (H31); permissions, web addresses and logos for both grounds (H16) |
| Titles, descriptions, share picture, sitemap | Text check, proofreading, facts (H45, H18, H19) |
| One workflow checks every push and publishes `main` only when all checks pass: code, content, sizes, finished pages, 43 browser tests with axe-core, Lighthouse | Test on the live address and on real phones (H20a, H20) |
| | Speed on phones: 84–97 on 2026-12-10, still only a warning (step 4.1) |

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
| 6 | ✅ | H7 Brand colours, H8 logo (done 2026-12-08) | R3 | — |
| 7 | ✅ | C2 Brand into tokens + contrast check (step 1.2) | Claude | 6 |
| 8 | 🟠 P1 | H22 KVKK consent, then H10 and H30 team. H11 history does not have to wait for it. H9 projects is done, H12 copy almost | Advisor, R4 | — |
| 9 | 🟠 P1 | C3 Review and load content (step 1.3). Projects and sponsors are in; team and history wait | Claude | 8 |
| 10 | ✅ | C4 Design system pass (step 2.1). The approval step was dropped (H17); the fonts stay temporary until H29 | Claude | 7 |
| 11 | 🟠 P1 | H13 Hero video with poster, H48 photos | R3 | — |
| 12 | 🟠 P1 | C5 Put the video in, then review the hero (steps 2.2, 2.5). The Home sections and texts are built | Claude | 11 |
| 13 | ✖️ | ~~H15 How students join~~: closed, members are selected by the club | — | — |
| 14 | ❌ | ~~H17 Approve the design direction~~: dropped by the team 2026-12-19 | — | — |
| 15 | ✅ | C6 Content pages, language polish, responsive pass (week 3). Team and History fill themselves when their content arrives (8) | Claude | — |
| 16 | 🟡 P2 | C7 Performance ≥ 90 (step 4.1). **In progress:** all 22 pages are prerendered; the scores on phones are still open | Claude | 15 |
| 17 | 🟡 P2 | C8 axe tests, share picture and size limits are done (steps 4.2, 4.4, 4.5); the anti-slop gate runs in part (4.3) | Claude | 15 |
| 18 | 🟡 P2 | H45 check of the live texts, H19 facts and placeholders, H18 proofreading | R4 | 15 |
| 19 | 🟡 P2 | H20a + H20 Test on the live site and on real phones | Team | 16, 17 |
| 20 | 🟡 P2 | Launch (step 4.7). H21 is decided: `main` | R1 + team | 19 |
| 21 | 🟢 P3 | H16 Sponsors: three are online. Needed for them now: written permission, web address, logos for light and dark ground. More sponsors when ready | R4 | — |
| 22 | ⏸ on hold (VPS to be discussed) | Phase 2: H23 VPS, H24 Planka, then C9 backend/panel (steps 5.1–5.9), H47 login and first admin account (was H26), H25 DNS cut-over | R1, Claude | 20 |
| 23 | 🟢 P3 | H6 Claude GitHub App (optional) | R1 | — |
| 24 | 🟡 P2 | H31 sponsorship deck and contact, H35 first news posts → C10 site additions (steps 3.8, 3.9). H32 results (3.7): none yet | R4, Claude | 15 |
| 25 | 🟢 P3 | H36 roles, H37 KVKK rules for member data | R1, advisor | before 22 |
| 26 | 🟢 P3 | C11 panel content management (steps 5.10–5.13) | Claude | 22 |
| 27 | 🟢 P3 | H38 choose first member apps → C12 member apps, first wave (steps 6.1–6.3) | Team, Claude | 26 |
| 28 | 🟢 P3 | H39, H40 → C13 member apps, second wave (steps 6.4–6.7). 6.8 waits for a new decision: H41 was dropped | Leads, Claude | 27 |

Rows 8, 11, 21 and 24 wait for people, not for code, and can run in parallel.

---

## Week 1 — close-out

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 1.1 Preview launch ✅ 2026-12-07 | `ci.yml` (job `publish`), `public/CNAME` | H1, H3, H4, then Claude verifies | `https://preview.turanteam.tr` serves `/`, `/en/`, `/projects/` and the 404 page with HTTPS |
| 1.2 Brand in tokens ✅ 2026-12-08 | `tokens.css` colour roles, `docs/design/DESIGN.md` § Colour | H7 → Claude | No `TODO(brand)` left; AA contrast verified in light and dark |
| 1.3 First content 🟨 | `content/*/index.json`, validated by `validate:content` | H9–H11 → Claude reviews | At least 3 projects, 4 members, 5 history events, all sourced; CI green. Today: 6 projects, no members, no events |

## Week 2 — design direction, hero and home

Tools (see `docs/system/ARCHITECTURE.md` § 11): `brutalist-industrial` pack for the system, Hallmark in custom mode for the hero, Impeccable for critique.

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 2.1 Design system pass ✅ 2026-12-10 | `docs/design/DESIGN.md`, `tokens.css`: grid, type scale, signal colour | Claude (design-taste + brutalist-industrial), R3 approves | `docs/design/DESIGN.md` has no open item except the hero and the fonts (H29) |
| 2.2 Hero 🟨 | Hero section in `pages/Home.tsx`; sources from `public/media/hero/` | Claude, with H13 | WebM/MP4 + poster, `muted playsinline loop`, a visible pause button; poster only on mobile and under reduced motion; title and text under the video, visible at 1280×800; budget check passes. Built with an empty frame: the video is missing |
| 2.3 Home sections ✅ | Sections in `pages/Home.tsx` using `useProjects/useTeam/useSponsors` | Claude | Each section renders real data or an empty frame, never fake items |
| 2.4 Copy ✅ | `locales/{tr,en}/`: `common.json` and one file per page (`home.json`, …) | H12 → Claude | No hard-coded UI text in components |
| 2.5 Review | Impeccable `critique` on the hero; Hallmark `sloplint` | Claude | Every Floor finding fixed. Waits for the video (2.2) |

## Week 3 — content pages, language, responsive

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 3.1 Projects list + detail ✅ | `pages/Projects.tsx`, `ProjectDetail.tsx`; project `links` (YouTube, GitHub, PDF) as plain links, no embedded player | Claude | Specs, status, year, photo and links per project; bad slug → 404. A gallery and build stages have no place yet: they wait for material (H48) |
| 3.2 Team, History, Sponsors ✅ | `pages/Team.tsx`, `History.tsx`, `Sponsors.tsx` | Claude | Team grouped by department; history as a dated timeline with sources; sponsors in one strip, without levels (2026-12-29). Team and History are tried with sample data and wait for real content |
| 3.3 Language switch polish ✅ | `Layout.tsx`, `paths.ts`, `useDocumentMeta` | Claude | Switching keeps the same page; every string translated; `lang` correct |
| 3.4 Responsive pass ✅ | All `*.module.css`, tokens | Claude | Checked at the widths in `docs/design/DESIGN.md` § Space and layout; `npm run check:browser` repeats it for every page |
| 3.5 Optional signature | Boot-log intro (`docs/design/DESIGN-REFERENCES.md`); the countdown is step 3.10 | Claude, if R3 approves | ≤ 1.5 s, skippable, once per session, off under reduced motion |
| 3.6 Deploy on every push ✅ | `ci.yml`, job `publish` | Decided 2026-12-09 (H21) | Every push to `main` that passes the checks is published on the preview (moved from `özgürünkurabiyedeposu` on 2026-12-10) |

### Phase 1+ — site additions (weeks 3–4, static, no server)

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 3.7 Results ledger (⏸ no results yet; the empty table on Home was removed 2026-12-24) | `content/history/` (`source` link required), Home "Sonuçlar" table, History page | Claude + H32 | Every result has year, competition, placement and an official link |
| 3.8 Sponsorship page + PDF 🟨 | `pages/Sponsors.tsx`, `public/files/` (new folder) | Claude + H31 | Done: "why support us", Instagram as contact. Open: official contact, PDF with a download link |
| 3.9 News / blog | New `content/news/` + `newsPost` schema in `packages/shared`, `pages/News.tsx`, `NewsPost.tsx`, sitemap | Claude + H35 | List + detail pages in TR/EN; dates; category tags |
| 3.10 Countdown (⏸ shelved 2026-12-09: no competition planned) | Small component on Home, data in a new content file | Claude + H33 | Shows the next competition; hides itself after the date |

## Week 4 — quality gates and launch

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 4.1 Performance ≥ 0.90 and real 200s 🟨 | Every page is prerendered to static HTML with its main CSS inside (`scripts/prerender.ts`, runs after `vite build`), so GitHub Pages also answers project pages with status 200 | Claude | Every page returns 200 ✅. Open: Lighthouse performance ≥ 0.90 on the measured pages, then **blocking** again in `lighthouserc.json` |
| 4.2 Accessibility tests ✅ | `npm run check:browser`: axe-core (WCAG 2.2 AA) on every page, also in CI | Claude | 0 violations on all pages |
| 4.3 Anti-slop gate 🟨 | `check:dist` searches the finished pages for part of the bans (`docs/design/AI-PATTERNS-TO-AVOID.md` § 10). Hallmark `sloplint --render` only by hand; Gesso optional | Claude | 0 FAIL; Reflex items fixed or waived with a reason |
| 4.4 Social previews ✅ | OG/Twitter meta in `useDocumentMeta`, one picture for all pages: `public/og/home.jpg` | Claude + R3 | Links show a correct card when shared (to be looked at once on the live address: H20a) |
| 4.5 JS budget ✅ | `check-dist.ts`: gzip limits for main JS (140 KB), all JS (155 KB), CSS (12 KB) and the largest page (20 KB) | Claude | Limit set and enforced in CI |
| 4.6 Human checks | H18, H19, H20a, H20, H22, H45 | Team | All ticked |
| 4.7 Launch preview | `ci.yml`, job `publish` | R1 + team | `preview.turanteam.tr` final; announced on Instagram |

## Phase 2 — weeks 5–7: member panel

⏸ On hold since 2026-12-09, until the server question is decided (H23).

| Step | Integrates with | Who | Done when |
|---|---|---|---|
| 5.1 Backend workspace | `backend/` added to root `workspaces`; Express 5 + Prisma; imports `@turan/shared` | Claude | `npm run dev -w backend` serves `/api/projects` from Postgres |
| 5.2 Database | `backend/prisma/schema.prisma` (models in ARCHITECTURE § 5), seed from `content/` | Claude | Migration + seed run in Docker locally |
| 5.3 Docker + reverse proxy | `docker-compose.yml` (backend, Postgres), `/api` proxy + fallback to the 404 page. Decisions first: `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md` (the proxy may be the existing Caddy) | Claude + H23 | Containers run on the VPS |
| 5.4 Switch data mode | `VITE_DATA_MODE=api`; no changes in the pages (the adapter does it). Open: the build must reach the API to prerender, and run again after a content change ([CODE-34](../ai/audit-2026-12-29/CODE.md)) | Claude | Same pages, data from the API |
| 5.5 Auth + invites | `/api/auth/*`, `/api/admin/invites`, sessions table, argon2id, rate limits | Claude + H47 | Invite → accept → login → logout works; cookie flags verified |
| 5.6 Panel UI | New `frontend/src/features/panel/` lazy-loaded only when `VITE_ENABLE_PANEL=true`; its root element carries `data-app="member-panel"`, the text that `check:dist` looks for | Claude | Panel code absent from phase 1 builds (CI check) |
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
| 6.8 | **Alumni network** | Alumni who opted in; mentoring volunteers | `User.role = alumni` + consent flags | ⏸ H41 was dropped 2026-12-19 |

Rules for every member app: KVKK rules from H37 apply; no phone numbers or addresses of minors; every list has an empty state; TR + EN; keyboard accessible; role checks on the server, not only in the UI.

---

## Risks to watch

| Risk | Early sign | Response |
|---|---|---|
| Content late (H10, H11) | **Has happened:** team and history are still empty in week 4 | The pages show empty frames and fill themselves later; do not invent; escalate to the club |
| Hero video late or too large (H13) | **Has happened:** neither video nor poster in week 4 | Ask for one good photo first and ship with it as the poster image; CI blocks anything over 2 MB |
| Performance stuck below 0.90 | Step 4.1 does not reach target | Prerendering is done; next is less JavaScript. Keep the warning until it passes, never fake the score |
| Design drift | Two direction tools used on one task | One tool per layer (ARCHITECTURE § 11) |
| Secret in the repo | Anything that looks like a token in a diff | Remove it, rotate the secret, log it |
