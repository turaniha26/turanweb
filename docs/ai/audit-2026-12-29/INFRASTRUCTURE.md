# Infrastructure Findings

Checks, publishing, packages, hosting and security: what there was on 2026-12-29 and what it should be.

- The column **"At commit `bb18ab4`"** and the section "Checked and fine" describe the state of 2026-12-29, the column **"Status"** that of 2026-12-30. Line numbers are those of that commit.
- The advice in "Should be" comes from the pages listed in [SOURCES.md](SOURCES.md).
- What the status words mean: [README.md](README.md#status-words).

---

## 1. Checks before publishing

| ID | Where | At commit `bb18ab4` | Should be | Verified by | Status |
|---|---|---|---|---|---|
| INF-01 | `.github/workflows/deploy-pages.yml:4-7,28-30` | Every push to `main` is published at once. The deploy runs beside CI and repeats only the content check, the media limit and the build. A failed lint, type check, panel check or accessibility check does not stop it | The deploy waits for all checks. `README.md:148` already promises that | Read in the workflows | `fixed`. One workflow (`.github/workflows/ci.yml`): the job `publish` needs the job `check` |
| INF-02 | `lighthouserc.json:6` | Lighthouse opens `/index.html`. The site does not know this address and shows "Sayfa bulunamadı", so the accessibility gate judges that page and not Home | Real addresses: `/`, `/team/`, `/projects/`, `/en/`. Speed is only a warning; `docs/system/ARCHITECTURE.md:227` allows that until week 4 | Browser test; the three reports saved on 2026-12-05 show the same page | `fixed`. `/`, `/team/`, `/projects/`, `/en/`. Speed is still only a warning |
| INF-03 | `.github/workflows/ci.yml:26` | The panel check looks for the word `member-panel`, which stands nowhere else in the repo, and it also passes when the folder is missing. It cannot fail | Agree on a marker that all panel code contains, and check that the folder exists | Tested | `fixed`. The marker is `member-panel`: a comment in `frontend/src/app/router.tsx` requires it, `scripts/check-dist.ts` looks for it |
| INF-04 | `scripts/` | Nothing checks the finished pages: addresses, links, titles, share tags | A check of the finished build. `scripts/check-dist.ts`, written during this audit, needs about 1 second and finds 36 problems in this build | Run on this build | `fixed` |
| INF-05 | whole repo | There are no automatic tests, neither for functions nor in a browser, and no document says so | axe-core and tests like a visitor would make them, on the built pages (ROADMAP 4.2) | Read in the repo | `fixed`. 43 browser tests with axe-core (`scripts/check-browser.ts`). There are still no unit tests |
| INF-06 | `package.json:15-16` | Lint covers only `frontend/`. `scripts/` is neither linted nor type-checked, `packages/shared` is not linted | Cover everything. Both tools already pass on these files, so nothing has to be repaired first | Both tools run by hand | `fixed` |
| INF-07 | `scripts/check-budgets.ts` | JavaScript has no size limit | Limits in the build check, see § 5 | Measured | `fixed` |
| INF-08 | `.github/workflows/ci.yml:28` | CI downloads the Lighthouse tool on every run, outside the lockfile, so its version can change by itself | A normal development dependency | Read in the workflow | `fixed`. Another way: an exact version, and the site is packed before the tool runs, so the tool cannot change the published files. As a dependency it would make every installation much larger |

---

## 2. GitHub Actions

| ID | Where | At commit `bb18ab4` | Should be | Verified by | Status |
|---|---|---|---|---|---|
| INF-09 | both workflows | checkout v5, setup-node v5, upload-pages-artifact v3, deploy-pages v4 | v7.0.1, v7.2.0, v5.0.1, v5.0.1. According to the release notes this workflow needs no other change | Release pages, 2026-12-29; no workflow was run | `fixed` |
| INF-10 | `.github/workflows/ci.yml`, `.github/workflows/deploy-pages.yml:9-12` | `ci.yml` sets no permissions. In the deploy, both jobs may publish | Read-only by default; only the publishing job gets write access | Read; GitHub documentation | `fixed` |
| INF-11 | both workflows | Actions are named by a version that can be moved (`@v5`) | GitHub's lockfile for workflows, or the full commit number | GitHub documentation | `fixed`. Full commit numbers; Dependabot updates them |
| INF-12 | `.github/workflows/deploy-pages.yml:14-16` | A new push cancels a publication that is under way | Let it finish (`cancel-in-progress: false`), as in GitHub's own template. Vite's example cancels; the report follows GitHub | Read; both templates | `fixed` |

---

## 3. Packages and repository

| ID | Where | At commit `bb18ab4` | Should be | Verified by | Status |
|---|---|---|---|---|---|
| INF-13 | root folder | No Dependabot, no `.editorconfig`, no `.gitattributes` | Dependabot once a week: small updates in one group, 7 days of waiting time, 30 for large versions | Read in the repo | `fixed` |
| INF-14 | `package.json` files | No known security problem. Newer versions exist: React Router 8.5.5 (installed 8.5.3), Vite 8.4.6 (8.4.1), TypeScript 7.1 (7.0.2), Fontsource 6. `@types/node` is for Node 26, the project runs on Node 24 | Small updates first. React Router must not go below 8.5.3 | `npm audit`: 0; installed versions | `open`. `@types/node` now fits Node 24. Dependabot brings the newer versions, one tested pull request at a time |
| INF-15 | `frontend/package.json`, `package.json` | `zod` is used by `frontend/src/lib/data/api.ts:3` and `scripts/validate-content.ts:3` but not listed there. It works only because `packages/shared` brings it along | List it where it is used | Read in the code | `fixed` |
| INF-16 | `frontend/.oxlintrc.json:2` | The path of the settings schema does not exist, so an editor cannot warn about mistakes in this file | `../node_modules/oxlint/configuration_schema.json` | File looked up | `fixed` |
| INF-17 | `frontend/package.json:8` | The build uses `cp` and `find`, which a normal Windows terminal does not have. The beginner guide invites Windows users | Do these steps in the scripts | Read in the code; not run on Windows | `fixed`. Not run on Windows |
| INF-18 | root folder | There is no `AGENTS.md`, so other AI tools do not find the project rules | Shared rules in `AGENTS.md`, and `@AGENTS.md` as the first line of `CLAUDE.md`. When both files exist, Claude Code reads only `CLAUDE.md` | Documentation of the tools | `fixed`. `AGENTS.md` and `docs/ai/MODEL-HANDOFF.md`. The import line in `CLAUDE.md` is a proposal for the owner |

---

## 4. Hosting

| ID | Where | At commit `bb18ab4` | Should be | Verified by | Status |
|---|---|---|---|---|---|
| INF-19 | live site | `/.vite/manifest.json`, an internal build file, is public. Harmless | Delete it after the build | Live site: 200 | `fixed` |
| INF-20 | `frontend/src/lib/seo/useDocumentMeta.ts:7`, `scripts/prerender.ts:4`, `scripts/generate-sitemap.ts:4` | The address of the site stands in three files | One place (`frontend/src/app/links.ts`), compared with `CNAME` by the build check | Read in the code | `fixed` |
| INF-21 | `robots.txt`, all pages | Search engines may list the preview address: everything is allowed and no page says `noindex`. No document records a decision | Decide. To hide it, write `noindex` into the finished HTML and do not block the pages in `robots.txt`, because a blocked page cannot show its `noindex` | Build; documents searched | `needs the team` |
| INF-22 | `docs/system/ARCHITECTURE.md:205,310` | "Secret scanning is on", but nobody recorded switching it on | R1 checks the repository settings | Read in the documents | `needs the team` |
| INF-23 | phones | Speed was not measured again. Last values (2026-12-10): 86–97 at 320 px, 84–91 at 360 px, 78–90 on tablets, 99–100 on desktop. The goal is 90 | Measure on the live site when the fixes are out | `docs/system/ARCHITECTURE.md` § 14 | `open`. The new workflow writes the scores of every run on its summary page on GitHub ([MODEL-HANDOFF.md](../MODEL-HANDOFF.md) M9) |
| INF-24 | GitHub Pages | The site cannot send its own security headers. Browsers may keep a page for 10 minutes (`max-age=600`) | Known limit until phase 2 | Measured; documentation | `kept on purpose` |
| INF-25 | `frontend/public/turanicon.svg`, `turkishflag.svg` | Published but not used | `docs/design/DESIGN.md:18-19` lists them as brand files. The code report would move them to `design/brand/` | Searched in the code | `kept on purpose` |

---

## 5. Sizes

Compressed with gzip, 1 KB = 1024 bytes, as the build check counts.

| | Commit `bb18ab4` | Proposed limit |
|---|---|---|
| Main JavaScript file | 131.4 | 140 |
| All JavaScript | 138.2 | 155 |
| All CSS | 6.8 | 12 |
| Largest page | 7.5 | 20 |

The build writes 10 pages and `404.html`; with the project pages (CODE-01) it is 22. Measured with 1 KB = 1000 bytes, the main file is 134.5; other documents use that way of counting. The sizes after the corrections are in [CODE.md](CODE.md#6-sizes-after-the-fixes).

---

## 6. Checked and fine

- `npm audit` finds nothing. The lockfile matches all three `package.json` files and uses only the npm registry.
- No dependency is unused.
- GitHub Pages answers `/team` with a redirect to `/team/`, `/team/` with the page, and an unknown address with `404.html` and status 404. The local test server does the same.
- The CI and deploy runs of commit `bb18ab4` were green.
- The `CNAME` file is not needed when a workflow publishes the site; the address is set in the repository settings (GitHub documentation).

**Not tested:** the workflows with the new versions, Windows, the GitHub settings.

---

## 7. Found while fixing

- **Firefox in tests:** it draws focus rings only in the window in front, and it slows down background tabs. The browser test therefore uses windows and brings one to the front before keyboard steps (`inFront()` in `scripts/check-browser.ts`). Verified while writing the test.
