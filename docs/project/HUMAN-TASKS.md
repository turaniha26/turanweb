# Human Tasks

Work that only people on the team can do: access, accounts, real content and decisions. Claude cannot do these. The list is sorted by **priority**: do the top first. Tick an item when it is done and note the date.

| Role | Area | Person |
|---|---|---|
| **R1** | Infrastructure: repo, CI, deploy, DNS, Docker | Özgür Kağan Üstün |
| **R2** | Interface: React, routing, data layer | Muhammet Slek |
| **R3** | Design: visuals, photo/video selection, logo, colour and font choices | Şevval Yıldız |
| **R4** | Content: TR/EN copy, facts with sources, finding photos and videos | Feryal Ceylin Erten |

All four roles were assigned on 2026-12-09. Each person's detailed brief, with limits, is in `docs/guide/roller/` (local only, not committed).

**Handover rule (2026-12-09):** R3 and R4 do not use GitHub. They **write text, find and choose photos and videos, and work on visuals**, then hand the material to R1 or R2 (shared folder or message). **R1/R2 (with Claude) do all entry and upload:** JSON files, translation files, compressing and uploading media. Where a task below names a file path, that is where R1/R2 put the material.

Status: ⬜ open · 🟨 in progress · ✅ done · ⏸ on hold · ✖️ closed by a decision · ❌ dropped or merged. IDs (H0…H48) never change, even when the order does. H34 was deleted; its number is not used again.

## Priority levels

| Level | Meaning | When |
|---|---|---|
| 🔴 **P0: Urgent** | The site cannot go online without it | This week, now |
| 🟠 **P1: High** | Design and content work is blocked until it is done | Now (planned for weeks 1–2) |
| 🟡 **P2: Medium** | Needed before the public launch | Weeks 3–4 |
| 🟢 **P3: Later** | Phase 2 or optional | Week 5 onward |

---

## ✅ P0: Urgent (done: the preview is online since 2026-12-07)

Nothing left to do here; the table is kept as a record.

| Order | # | Task | Owner | How | Status |
|---|---|---|---|---|---|
| 1 | H1 | Turn on GitHub Pages and set the custom domain | R1 (repo admin) | Step by step: [DNS ve Yayın Rehberi](../archive/DNS-VE-YAYIN-REHBERI.md) steps 1 and 3. Custom domain must be **`preview.turanteam.tr`**, not `turanteam.tr` | ✅ 2026-12-07: Source = GitHub Actions, custom domain `preview.turanteam.tr`, DNS check successful (screenshot 21:19) |
| 2 | H3 | Cloudflare record for the preview | R1 (whoever has Cloudflare access) | Guide step 2: `CNAME preview → turaniha26.github.io`, **DNS only (grey cloud)** | ✅ 2026-12-07: `preview` is a `CNAME` to `turaniha26.github.io`, DNS only (GitHub IPs 185.199.108–111.153) |
| 3 | H4 | First deploy | R1 | Automatic now: every push to `main` that passes the checks is published (▶ Actions → "Check and publish" is green). Only H1 (Source = **GitHub Actions**) is needed | ✅ 2026-12-07: first deploy green (run 47888210411); site live over HTTP |
| 4 | H5 | Enforce HTTPS | R1 | Settings → Pages → Enforce HTTPS, once the certificate is issued (minutes to an hour after H4) | ✅ 2026-12-07: Enforce HTTPS on; `http://` redirects 301 to `https://` |
| — | H28 | ~~Make `özgürünkurabiyedeposu` the default branch~~ | Team | **Decided 2026-12-07: no.** `main` stays the default branch, and since 2026-12-10 all work is on `main`. Share the normal link: `github.com/turaniha26/turanweb` | ✖️ closed |
| — | H0 | Verify `turanteam.tr` in GitHub account Pages settings with a TXT record | R1 (Özgür Kağan Üstün) | Guide (archived): [GOREV-H0-ALAN-ADI-DOGRULAMA.md](../archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md) | ✅ 2026-12-07: TXT `_github-pages-challenge-turaniha26` present; do not delete |
| — | H2 | Allow the work branch to deploy | R1 | Settings → Environments → `github-pages` → Deployment branches: No restriction | ✅ 2026-12-05 |

## 🟠 P1: High (design and content are waiting for these)

| Order | # | Task | Owner | Where it goes / how | Status |
|---|---|---|---|---|---|
| 5 | H27 | Assign R1–R4 to people | Club | R1 Özgür Kağan Üstün, R2 Muhammet Slek, R3 Şevval Yıldız, R4 Feryal Ceylin Erten | ✅ 2026-12-09 |
| 6 | H7 | Brand colours (official palette) | R3 | Send hex/OKLCH values; Claude writes them into `docs/design/DESIGN.md` + `frontend/src/styles/tokens.css` | ✅ 2026-12-08: official red `#FF0000`; palette red, black, white + greys |
| 7 | H8 | Logo files | R3 | SVG files in `frontend/public/brand/` and `frontend/public/`; Illustrator sources in `design/` (not there yet) | ✅ 2026-12-08: `brand/turan-dark.svg` (light bg), `brand/turan-light.svg` (dark bg), `turanicon.svg`, `turkishflag.svg` |
| 8 | H22 | KVKK / consent for students (minors) | Club advisor | Written consent for names and photos **before** H10 and H30, for alumni too. A short privacy note for the footer (needed before the launch) | ⬜ |
| 9 | H9 | First projects / aircraft | R4 gathers → R1/R2 enter | `content/projects/index.json` (example in `README.md`). Photos in `frontend/public/images/projects/` | ✅ 2026-12-24: six projects, three with a photo. Missing details and photos: `GEREKEN-METINLER.md`, `GEREKEN-GORSELLER.md` |
| 10 | H10 | Team members | R4 gathers → R1/R2 enter | First the advisor teacher, the team captain, the two team coordinators and the five department captains; the full list is H30. `content/team/index.json`, only with H22 consent. No e-mail or phone. Photos in `frontend/public/images/team/`. The pages show them without a change in the code | ⬜ after H22 |
| 11 | H11 | History and results, each with a source | R4 gathers → R1/R2 enter | `content/history/index.json`, `source` field filled in (three facts rule). Answered 2026-12-10: the school was operating in 2020–2021; the club was founded in 2021; builder Demiröz Grup; named after Hacı Şöhret Demiröz; official name "Turan Havacılık ve Bilişim Kulübü"; reference post for the intro copy: instagram.com/p/Dgk9L-Njgs3. There is no public source for the 2021 founding: write the club itself as `source`. A date may be a day, a month or only a year. Drafts, not on the site by decision of 2026-12-10: `RESEARCH-SCHOOL-AND-TEAM.md` § 4 | ⬜ |
| 12 | H12 | TR and EN copy: home intro, about, page intros | R4 | Send the text; Claude places it in `frontend/src/lib/i18n/locales/` (one file per page) | 🟨 Home, Projects, Team and Sponsors are written. Missing: the founding story and the lines in `GEREKEN-METINLER.md` |
| 13 | H13 | Hero video | R3 picks the footage → R1/R2 compress and upload | `frontend/public/media/hero/`: `hero.webm` + `hero.mp4` + `hero-poster.avif`, **< 2 MB in total**, silent loop, 16:9, ~6–10 s. No text in the picture (the title stands under it); keep the aircraft in the middle, because computers cut off the top and bottom. One good photo of an aircraft in flight can come first, as the poster. CI rejects files that are too large | ⬜ |
| 14 | H15 | ~~How students join~~ | — | **Decided 2026-12-08:** no open application; the club selects its members. The site has no "join" action | ✖️ closed |

## 🟡 P2: Medium (before the public launch)

| Order | # | Task | Owner | Notes | Status |
|---|---|---|---|---|---|
| 15 | H17 | Approve the design direction | Whole team | Review the hero and home on the preview; give feedback once, in writing |❌ 2026-12-19: dropped by the team |
| 16 | H14 | Flight videos on YouTube | R4 finds videos → R1/R2 upload | R4 picks the flight videos; R1/R2 upload them to the club's YouTube account and add the link to `links.youtube` |❌ 2026-12-19: dropped by the team |
| 17 | H19 | Three facts check | R4 | Every page has ≥ 3 sourced facts; no invented numbers; no empty frame and no "yakında" left before the launch (`docs/design/AI-PATTERNS-TO-AVOID.md` § 7). Fewer than three facts on 2026-12-30: History and the CNC project | ⬜ |
| 18 | H18 | Proofread TR and EN | R4 + a teacher | Spelling, Turkish characters, names, titles | ⬜ |
| 19 | H20a | Check the live address | R1 + one apprentice | Open every page of the menu in both languages and themes; send a link in a chat app and look at the preview picture; read the Lighthouse scores on the summary page of the last run (▶ Actions). Tell Claude about anything odd. The old report (`docs/guide/TEST-RAPORU.md`) is only for comparison. R1 also checks in the repository settings on GitHub that secret scanning is on, and decides with the team whether search engines may show the preview address (today they may) | ⬜ can start |
| 20 | H20 | Test on real phones | Whole team | Android + iPhone, slow connection, rotation | ⬜ |
| 21 | H21 | Choose the release branch | R1 + team | Decided 2026-12-10: `main` deploys the preview on every push. In phase 2 the live site (`turanteam.tr`) will also deploy from `main` unless the team decides otherwise | ✅ 2026-12-10 |
| 22 | H42 | Decide which experiments stay | Whole team | Look at the five scroll animations on the preview: aircraft assembly (Home), hangar door (Team), blueprint (Projects), take-off (History), logo stickers (Sponsors). Say which to keep; Claude removes the rest (`frontend/src/experiments/`) | ✅ 2026-12-18: none kept; archived in `design/archive/experiments/` |
| 23 | H43 | Confirm the logo-sticker idea | R1 + whoever handles sponsors | The Sponsors animation suggests that sponsor logos go on the aircraft. Confirm that this is true, or have it changed or removed |❌ 2026-12-19: dropped by the team |
| 24 | H44 | Real aircraft dimensions | Mechanics department → R1/R2 | Wingspan, length and tail span for the Projects drawing (now "—"), with the aircraft's name |❌ 2026-12-19: dropped by the team |
| 25 | H45 | Check the live texts | R4 | All texts on the preview: Home (intro, "Biz kimiz"), Projects (intro, six projects), Team ("Nasıl çalışıyoruz?", five departments), History (the short text), Sponsors ("Neden destek olmalısınız?"). They were written from verified facts (`RESEARCH-SCHOOL-AND-TEAM.md`, the club bylaws) and reworded on 2026-12-30; R4 confirms the wording with the club | ⬜ |
| 26 | H46 | Ask the school to fix the club's name | R1 or the advisor teacher | The school site's map lists "Demiröz İHA Kulübü"; the club's name is Turan Havacılık ve Bilişim Kulübü (Turan İHA) |❌ 2026-12-19: dropped by the team |
| 27 | H48 | Collect the needed images | R3 (Şevval) | Every photo, video and logo in `docs/project/GEREKEN-GORSELLER.md`, with permissions. Most urgent: a larger photo of Bartu, at least 1600 px wide (today 336×252) | 🟨 three aircraft photos and three logos are there |

## 🟢 P3: Later (phase 2 or optional)

| Order | # | Task | Owner | Notes | Status |
|---|---|---|---|---|---|
| 28 | H47 | Login and account storage | R1 (Özgür) — phase 2 | Phase 2, needs the VPS (H23) first. Set up sign-in and safe storage of account details, then create the first admin account on the server with the seed script (was H26); invites to others go out from the panel after that. No secrets in the repo | ⬜ after H23 |
| 29 | H16 | Sponsors (when the time comes) | R4 gathers → R1/R2 enter | `content/sponsors/index.json` + logos in `frontend/public/images/sponsors/`. **Written permission** from each sponsor to show the logo. For the three that are online, now: the permission, the web address, the exact spelling of the name, and a logo for light and one for dark ground (SVG or a large transparent PNG). With Unique Automatic Doors, also check the small text inside the logo and ask for its latest version | 🟨 three are online since 2026-12-29 |
| 30 | H23 | VPS access | R1 | SSH key for the deploy user; Docker and a reverse proxy (Caddy or nginx, decision K2) on the server | ⏸ on hold 2026-12-09: VPS to be discussed by the team; decisions K1–K10 in `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md` |
| 31 | H24 | Planka details | R1 | Address known: `https://planka.turanteam.tr`. Still needed: version, board IDs, list → status mapping. The API token goes **only** into the VPS `.env`, never into the repo or a chat | ⬜ phase 2 |
| 32 | H26 | First admin account | R1 | Merged into H47 (the admin account is created as part of the login setup) | ❌ 2026-12-19: merged into H47 |
| 33 | H25 | DNS cut-over | R1 (Cloudflare) | Apex `turanteam.tr` → VPS IP; `preview.` stays on Pages as staging | ⬜ last step of phase 2 |
| 34 | H6 | Install the Claude GitHub App (optional) | R1 (repo admin) | `/install-github-app` failed with "Couldn't access repository". Install the app from GitHub as the repo admin and follow the claude-code-action manual setup guide (`docs/setup.md` in that repo) | ⬜ optional |
| 35 | H29 | Choose the final fonts | R3 (Şevval) | Interim since 2026-12-10: Archivo + IBM Plex Sans + IBM Plex Mono. Avoid fonts on AI-default lists (Inter, Geist, Space Grotesk, JetBrains Mono; see `docs/design/AI-PATTERNS-TO-AVOID.md` § 8). Send the font names (and licence: must be free for web, e.g. OFL). Claude swaps them in `frontend/src/styles/global.css` and `tokens.css` (`--font-*`); nothing else changes | ⬜ later |
| 36 | H30 | Team list: ~40 members + alumni | R4 gathers → R1/R2 enter | Everyone who is not in H10 yet. For each person: name, department (mechanical / electronics / software / design / pr), role in TR and EN, lead yes/no, photo with consent. Alumni: graduation year and department. No e-mail or phone | ⬜ after H22 |

### Site additions and member platform (planned 2026-12-08; plan in `docs/project/ROADMAP.md` § Phase 1+ and § Phase 3)

The order of all tasks is in `docs/project/ROADMAP.md` § Priority order: there H31 and H35 are P2 (before the public launch), the others in this table P3.

| Order | # | Task | Owner | Notes | Status |
|---|---|---|---|---|---|
| 37 | H31 | Sponsorship deck (PDF) | R4 text + R3 design → R1/R2 upload | Who we are, what sponsors get, contact. Put it in `frontend/public/files/sponsorluk-dosyasi.pdf`, under 5 MB. Also decide the official contact for sponsors: since 2026-12-30 the Sponsors page leads to Instagram. An e-mail address would need an exception from the rule below | ⬜ |
| 38 | H32 | Results with sources | R4 gathers → R1/R2 enter | Year, competition, placement and a link to the official results list for each result. Goes into `content/history/` | ⏸ no results yet (2026-12-24) |
| 39 | H33 | Next competition and date | R1 | Name, date and official link, used for the countdown. Optional | ⏸ shelved 2026-12-09: no competition planned yet |
| 40 | H35 | First news / blog posts | R4 + departments | 2–3 posts to start (competition diary, "how we built it"). Can be adapted from Instagram posts | ⬜ |
| 41 | H36 | Panel roles and permissions | R1 + advisor | Confirm the role list: admin, advisor, department lead, member, alumni. Where do the team captain and the two team coordinators fit? Decide who approves what | ⬜ before phase 2 |
| 42 | H37 | KVKK rules for member data | Club advisor | What the member platform may store, for how long, and who sees it. No phone numbers or addresses of minors. Photo consent is recorded per person | ⬜ before phase 2 |
| 43 | H38 | Choose the first member apps | Team | Recommended first: tasks (Planka), announcements, calendar. Confirm or change the order in ROADMAP § Phase 3 | ⬜ |
| 44 | H39 | Inventory starting list | Electronics + Mechanical leads | Parts (motors, batteries, boards…): name, quantity, who has it. A spreadsheet is fine; Claude imports it | ⬜ phase 3 |
| 45 | H40 | Knowledge base starting documents | Department leads | Assembly guides, software setup, competition rules: existing files or notes | ⬜ phase 3 |
| 46 | H41 | Alumni contact consent | R4 | Which alumni agree to be listed and contacted for mentoring | ❌ 2026-12-19: dropped by the team |

---

## Rules for humans

- Never put passwords, tokens, e-mail addresses or phone numbers in the repo; it is public.
- Work on `main` (since 2026-12-10). Every push that passes the checks goes live on the preview.
- Run `npm run check` before pushing. If CI goes red, nothing is published and the old site stays online: read the failing step; content errors name the exact field.
- When you finish a task here, tell Claude, so that the docs and `docs/system/ARCHITECTURE.md` § 14 are updated.
- Every open task that needs a step-by-step explanation gets its own guide in `docs/guide/GOREV-<ID>-<SHORT-NAME>.md`. When the task is done, the guide moves to `docs/archive/` (see `docs/system/CONVENTIONS.md` § 2).
- If a priority should change, move the row and say why in the commit message. Never renumber the IDs.
