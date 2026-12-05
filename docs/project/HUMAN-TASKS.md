# Human Tasks

Work that only people on the team can do: access, accounts, real content and decisions. Claude cannot do these. Tick an item when it is done and note the date.

Roles: **R1** infrastructure · **R2** interface · **R3** design · **R4** content. Names are not assigned yet; use the codes.

Status: ⬜ open · 🟨 in progress · ✅ done

---

## Now: blocking the preview launch

| # | Task | Owner | How | Status |
|---|---|---|---|---|
| H1 | Turn on GitHub Pages | R1 (repo admin) | Settings → Pages → Source: **GitHub Actions**. Do not pick a suggested template | ⬜ (the public API still answers 404) |
| H2 | Allow the work branch to deploy | R1 | Settings → Environments → `github-pages` → Deployment branches: No restriction | ✅ 2026-12-05 |
| H3 | Cloudflare record for the preview | R1 (whoever has Cloudflare access) | DNS → `CNAME preview → turaniha26.github.io`, **DNS only (grey cloud)**. The proxy causes the current 525 error | ⬜ waiting for access |
| H4 | First deploy | R1 | Actions → "Deploy preview to GitHub Pages" → Run workflow (branch `özgürünkurabiyedeposu`). Then tell Claude, who checks the routes and logs the result | ⬜ after H1 + H3 |
| H5 | Enforce HTTPS | R1 | Settings → Pages → Enforce HTTPS, once the certificate is issued (minutes to an hour after H4) | ⬜ after H4 |
| H6 | Install the Claude GitHub App (optional) | R1 (repo admin) | `/install-github-app` failed with "Couldn't access repository". Install the app from GitHub as the repo admin and follow the claude-code-action manual setup guide (`docs/setup.md` in that repo) | ⬜ optional |

## Week 1–2: content and brand (blocking the design)

| # | Task | Owner | Where it goes | Status |
|---|---|---|---|---|
| H7 | Brand colours (official palette) | R3 | Send hex/OKLCH values; Claude writes them into `docs/design/DESIGN.md` + `frontend/src/styles/tokens.css` | ⬜ |
| H8 | Logo files | R3 | `frontend/public/brand/logo.svg`, `logo-mono.svg`, `favicon.svg`; Illustrator sources in `design/` | ⬜ |
| H9 | First projects / aircraft | R4 | `content/projects/index.json` (example in `README.md`). Photos in `frontend/public/images/projects/` | ⬜ |
| H10 | Team members | R4 | `content/team/index.json`. **Get each person's consent** for name and photo. No e-mail or phone. Photos in `frontend/public/images/team/` | ⬜ |
| H11 | History and results, each with a source | R4 | `content/history/index.json`, `source` field filled in (three facts rule) | ⬜ |
| H12 | TR and EN copy: home intro, about, page intros | R4 | Send the text; Claude places it in `frontend/src/lib/i18n/locales/` | ⬜ |
| H13 | Hero video | R3 | `frontend/public/media/hero/`: `hero.webm` + `hero.mp4` + `hero-poster.avif`, **< 2 MB in total**, silent loop, 16:9, ~6–10 s. CI rejects files that are too large | ⬜ |
| H14 | Flight videos on YouTube | R4 | Upload to the club's YouTube account; put the link in the project's `links.youtube` | ⬜ |
| H15 | How students join | R4 / club advisor | Decide the channel (form, e-mail, Instagram DM) so the site can link to it | ⬜ |
| H16 | Sponsors (when the time comes) | R4 | `content/sponsors/index.json` + logos in `frontend/public/sponsors/`. **Written permission** from each sponsor to show the logo | ⬜ later |

## Week 3–4: review and launch

| # | Task | Owner | Notes | Status |
|---|---|---|---|---|
| H17 | Approve the design direction | Whole team | Review the hero and home on the preview; give feedback once, in writing | ⬜ |
| H18 | Proofread TR and EN | R4 + a teacher | Spelling, Turkish characters, names, titles | ⬜ |
| H19 | Three facts check | R4 | Every page has ≥ 3 sourced facts; no invented numbers | ⬜ |
| H20a | Re-run the checks in `docs/guide/TEST-RAPORU.md` § 7 on your own computer after the first deploy, on the live address | R1 + one apprentice | Compare with the report; tell Claude about any difference | ⬜ |
| H20 | Test on real phones | Whole team | Android + iPhone, slow connection, rotation | ⬜ |
| H21 | Choose the release branch | R1 + team | Which branch deploys the live site; `main` only with the team's approval | ⬜ |
| H22 | KVKK / privacy | Club advisor | Consent for student photos and names (minors); a short privacy note in the footer | ⬜ |

## Phase 2 (weeks 5–7): member panel

| # | Task | Owner | Notes | Status |
|---|---|---|---|---|
| H23 | VPS access | R1 | SSH key for the deploy user; Docker and nginx on the server | ⬜ |
| H24 | Planka details | R1 | Version, board IDs, list → status mapping. The API token goes **only** into the VPS `.env`, never into the repo or a chat | ⬜ |
| H25 | DNS cut-over | R1 (Cloudflare) | Apex `turanteam.tr` → VPS IP; `preview.` stays on Pages as staging | ⬜ |
| H26 | First admin account | R1 | Created on the server with the seed script; invites are sent from the panel after that | ⬜ |
| H27 | Assign R1–R4 to people | Club | Update this file and `docs/system/ARCHITECTURE.md` § 12 | ⬜ |

---

## Rules for humans

- Never put passwords, tokens, e-mail addresses or phone numbers in the repo; it is public.
- Never push to `main`. Work on `özgürünkurabiyedeposu`.
- Run `npm run check` before pushing. If CI goes red, read the failing step; content errors name the exact field.
- When you finish a task here, tell Claude, so that the docs and `docs/system/ARCHITECTURE.md` § 14 are updated.
