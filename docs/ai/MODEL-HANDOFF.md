# Handoff for the Next Model

What a new AI model (or a new developer) needs to continue without reading everything: the state, how it works, the traps, the decisions and the open tasks. State of 2026-12-30.

The rules are in [`AGENTS.md`](../../AGENTS.md) and [`CLAUDE.md`](../../CLAUDE.md). The full list of faults found in the audit of 2026-12-29, with their sources, is in [`audit-2026-12-29/`](audit-2026-12-29/README.md).

---

## 1. Start here

1. Read the rules, then this file.
2. Run `npm ci && npm run check && npm run check:browser`. Everything `ok` is your starting point. If something fails before you have changed anything, tell the team first.
3. Read only what your task needs:

| Task | Read |
|---|---|
| Content (projects, people, events, sponsors) | [`README.md`](../../README.md) § "İçerik nasıl yazılır?", the schema in `packages/shared/src/`, [`CONVENTIONS.md`](../system/CONVENTIONS.md) § 4–5 |
| Texts | `frontend/src/lib/i18n/locales/`, the word list in [`audit-2026-12-29/COPY.md`](audit-2026-12-29/COPY.md) § 4 |
| Look and layout | [`DESIGN.md`](../design/DESIGN.md), then [`AI-PATTERNS-TO-AVOID.md`](../design/AI-PATTERNS-TO-AVOID.md) |
| Code | [`ARCHITECTURE.md`](../system/ARCHITECTURE.md) § 2–6, [`REPO-MAP.md`](../system/REPO-MAP.md) |
| Checks, publishing, hosting | [`ARCHITECTURE.md`](../system/ARCHITECTURE.md) § 8–9, `.github/workflows/ci.yml` |
| What comes next | [`ROADMAP.md`](../project/ROADMAP.md), [`HUMAN-TASKS.md`](../project/HUMAN-TASKS.md) |

---

## 2. The site today

Phase 1 (public site) is online at <https://preview.turanteam.tr>: 22 prerendered pages, 11 in each language. Phase 2 (server, member panel) is on hold.

| Page | Real content | Still missing |
|---|---|---|
| Home `/` | Texts, three aircraft, three sponsors | Hero video (H13), workshop photo (H48), department captains (H10) |
| Projects `/projects/` and one page per project | Six projects, three photos | Measurements, build stages, more photos; what the CNC project does |
| Team `/team/` | Texts about departments and how the club works | Every person and photo (H10, H30, after the consent H22) |
| History `/history/` | One fact (founded in 2021) | All events (H11) |
| Sponsors `/sponsors/` | Texts, three logos, Instagram as contact | Official contact and sponsorship deck (H31), logo permission (H16) |

A missing piece is a grey `<Slot>` frame or a sentence with "yakında". When real entries arrive in `content/`, Team, History and the captains on Home fill themselves; this was tried with sample people and events.

---

## 3. How it works

- **Pages:** `frontend/src/app/router.tsx` lists the routes, `frontend/src/pages/` holds one file per page, `frontend/src/app/Layout.tsx` the frame around them.
- **Content:** `content/<collection>/index.json` → checked by the Zod schemas in `packages/shared/src/` → bundled by `frontend/src/lib/data/static.ts` → read in pages with `useProjects()`, `useTeam()`, `useHistory()`, `useSponsors()`. Phase 2 swaps the source in `lib/data/index.ts`; pages do not notice.
- **Texts:** `useT()` reads `common.json`, `useT('team')` reads `team.json`. A wrong key fails the type check. `useLocalized()` picks `titleTr` or `titleEn` of a content entry.
- **Language:** only the address decides (`useLang()`). Build links with `localizedPath(lang, 'team')`.
- **Build:** `vite build`, then `scripts/prerender.ts` writes one finished HTML file per page (list: `pages()` in `frontend/src/entry-server.tsx`) and `404.html`, then `scripts/generate-sitemap.ts`.
- **Checks and publishing:** `.github/workflows/ci.yml`. Job `check` runs `npm run check`, `npm run check:browser` in Chrome and Lighthouse; job `publish` starts only when all of them pass, and only on `main`. If a check fails, the old site stays online.
- **A new page needs:** the page file, a route in `router.tsx`, a line in `pages()` in `entry-server.tsx`, `NAV` in `Layout.tsx`, a text file in each language and a line in `frontend/src/i18next.d.ts`.

---

## 4. Decisions: do not undo

These were made by the team. Change them only when a person asks for it.

| Date | Decision |
|---|---|
| 2026-12-08 | Red `#FF0000`, black, white and greys. Red is the only signal colour |
| 2026-12-08 | No "join the team" action: the club selects its members |
| 2026-12-10 | Work on `main`; every push that passes the checks is published |
| 2026-12-10 | "Turan İHA" is the short name for the logo and the main heading. Titles and texts use the full club name |
| 2026-12-18 | No scroll animations. The old ones are in `design/archive/experiments/` |
| 2026-12-19 | Team: the photo of a department captain ends level with the last row of members |
| 2026-12-24 | Support goes to projects, not to competitions. No competition results on the site |
| 2026-12-28 | Header: logo left, menu in the middle, switches right, about 62 px from the edges at 1440 px |
| 2026-12-28 | Home, "Biz kimiz": the photo is as large as the text |
| 2026-12-28 | The Team strip marks the current section; the section itself does not light up |
| 2026-12-29 | Sponsors: centred text, one strip of logos moved by hand, at most 5 visible, names under them |

Technical decisions of the audit, with their reasons in [`ARCHITECTURE.md`](../system/ARCHITECTURE.md) § 14: every address ends with `/`; one workflow that checks and publishes; text never stands on the hero video; an arrow is always the `ArrowText` component.

---

## 5. Traps

Each of these has cost time once.

| Trap | What to do |
|---|---|
| `<a href="#team">` lands in the wrong place or breaks "back" | `<Link to="#team">` from React Router. `<ScrollRestoration/>` in `Layout.tsx` does the scrolling; do not scroll by hand |
| The first render differs from the HTML of the build (React error #418, page flashes) | Never read `window`, `matchMedia`, storage or the clock while rendering. Do it in `useEffect` |
| `/team` instead of `/team/` | GitHub Pages answers with a redirect. Always use `localizedPath()` |
| A folder in `public/` with the name of a page (`team`, `sponsors` …) | The build writes the page into a folder with that name, so the files would mix. Images live under `images/` |
| `max-width: 65ch` gives lines of about 88 characters | Use `var(--measure)`. `1ch` is the width of "0", which is wide in our font |
| Bold text looks smeared | Only the weights 400 and 600 of the text font are loaded; headings use 800 |
| → or ↗ typed as text | No font of the site has these signs. Use `<ArrowText text="…" to="right" />` |
| A phone rule in CSS has no effect | With equal weight the later rule wins: put media queries after the general rule |
| A sticky bar covers the heading of a `#` link | Give the section a `scroll-margin-top` as high as the bar (see `Team.module.css`) |
| White logo on the light theme | Set `"logoGround": "dark"` for that sponsor |
| The site looks old after publishing | Browsers may keep a page for 10 minutes. Reload it |
| `check:browser` with Firefox from the Ubuntu snap | It cannot read `/tmp`, so the profile is in `.cache/`. Focus rings are drawn only in the window in front: use `inFront(page)` in a test |
| `check:browser` tests an old version | It opens `frontend/dist`. Run `npm run build` first |
| `check:browser` passes on your computer and fails on GitHub | GitHub uses Chrome, your computer perhaps Firefox. The failed test and its reason stand on the summary page of the run |

---

## 6. Is it done?

1. `npm run check` and `npm run check:browser` print only `ok` lines.
2. You have looked at the page at 390 and 1440 px in both themes and both languages.
3. A new behaviour has a test in `scripts/check-browser.ts`; a new rule about finished pages is in `scripts/check-dist.ts`.
4. Both languages say the same, and every fact has a source.
5. The documents listed in [`AGENTS.md`](../../AGENTS.md) are up to date.
6. After a push: the run "Check and publish" on GitHub is green, and the change is visible on the preview.

---

## 7. Open tasks for a model

Size: **S** = one or two files, clear result · **M** = several files or a design decision · **L** = plan it first. A small model can do S; give M and L to a strong one.

| # | Task | Starts when | Where | Done when | Size |
|---|---|---|---|---|---|
| M1 | Hero video | `hero.webm`, `hero.mp4` and `hero-poster.avif` are in `frontend/public/media/hero/` (H13) | Replace the `<Slot kind="video">` in `pages/Home.tsx` | Muted, loops, `playsInline`, poster first. Does not start with reduced motion. Has a visible pause button (WCAG 2.2.2). Together under 2 MB. No text on the picture | M |
| M2 | Workshop and group photo | `workshop.avif` and `team.avif` are in `frontend/public/images/club/` (H48) | `<Slot kind="image">` in `pages/Home.tsx` (`aboutPhoto`) and `pages/Team.tsx` (`photo`) | Real `<img>` with a description in both languages; the frame keeps its size while it loads | S |
| M3 | People | Consent (H22) and list (H10, H30) are there | `content/team/index.json`, photos in `images/team/`. No `department` = leadership, `"lead": true` = captain, `"active": false` + `graduationYear` = alumni | Team and Home show them without a code change; `npm run check` passes | S |
| M4 | History | Events with sources arrive (H11) | `content/history/index.json`. A date may be a day, a month or only a year | Each event has a `source`, each photo a description in both languages | S |
| M5 | Sponsor contact and deck | The club has decided (H31) | End of `pages/Sponsors.tsx`, `locales/*/sponsors.json`, `app/links.ts` | The contact stands before the Instagram link | S |
| M6 | Logos for both themes | The sponsors send files (H16) | `packages/shared/src/sponsors.ts`, `components/SponsorLogo.tsx` | No plate behind the logo is needed any more | M |
| M7 | Photos in several sizes | Large originals are there (Bartu is only 336×252 px) | `srcset` and `sizes` in `Home.tsx`, `Projects.tsx`, `ProjectDetail.tsx` | A phone loads a small file; the pages look the same | M |
| M8 | Package updates | Dependabot opens a pull request (Mondays) | The pull request | Both checks pass. Read the release notes of large versions. React Router never below 8.5.3 | S |
| M9 | Speed on phones | The first CI runs with the new workflow are there | Lighthouse scores on the summary page of the run | At least 90 on every measured page. Then make the limit in `lighthouserc.json` an error | M |
| M10 | Hide or show the preview in search engines | The club has decided | `robots` in `lib/seo/useDocumentMeta.ts`, the same check in `scripts/check-browser.ts` | To hide it: `noindex` in the HTML, not a block in `robots.txt` | S |
| M11 | Launch at `turanteam.tr` | Texts checked (H18, H19, H45), phones tested (H20) | `SITE_URL` in `app/links.ts`, `public/CNAME`, DNS (H25) | `npm run check` compares both addresses. Then add the club as structured data (JSON-LD) on Home and register the sitemap with the search engines | M |
| M12 | News | First posts exist (H35) | ROADMAP 3.9 | New collection with schema, list and detail pages, both languages | L |
| M13 | Member panel | The server question is decided (H23, K1–K10) | ROADMAP phase 2, [`GOREV-H23-FAZ2-ALTYAPI.md`](../guide/GOREV-H23-FAZ2-ALTYAPI.md) | Panel code carries `data-app="member-panel"`, so that the build check can keep it out of the public site | L |

---

## 8. Waiting for people

Models cannot do these. Details and owners: [`HUMAN-TASKS.md`](../project/HUMAN-TASKS.md).

- **Blocks the most:** written consent for names and photos of students (H22). Without it no person can be shown.
- **Then:** hero video (H13), photos (H48), sponsor contact (H31), logo permission of the three sponsors (H16).
- **Before the launch:** text check by the club (H45), proofreading (H18), facts (H19), test on real phones (H20).
- **Open questions** from the audit (names, contacts, wording, small design choices): [`audit-2026-12-29/README.md`](audit-2026-12-29/README.md#decisions-for-the-club).
