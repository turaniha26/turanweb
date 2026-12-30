# Code Findings

Faults in the site code, the addresses, the prerendered pages, the data and the scripts, found in the audit of 2026-12-29.

- The column **"What is wrong"** and the section "Checked and fine" describe commit `bb18ab4` (2026-12-29), the column **"Status"** the state of 2026-12-30. Paths start at the root of the repo; in "Where", paths and line numbers are those of that commit.
- **Tried** in "What is right" means: tested on a copy of the site, and it worked. Without this word the solution is advice.
- **Browser test** means: seen in Firefox. **Read in the code** means: nobody has seen the effect yet.
- CI, packages and hosting are in [INFRASTRUCTURE.md](INFRASTRUCTURE.md), layout and accessibility in [DESIGN.md](DESIGN.md).
- What the status words mean: [README.md](README.md#status-words).

---

## 1. Addresses and prerendered pages

| ID | Where | What is wrong, and what people notice | What is right | Verified by | Status |
|---|---|---|---|---|---|
| CODE-01 | `scripts/prerender.ts:24`, `scripts/generate-sitemap.ts:10-11` | The sitemap lists 12 project addresses (6 projects, 2 languages) for which the build writes no page. The server answers 404: search engines ignore them, and visitors see an empty page until JavaScript has loaded | Build the project pages too (tried) | Live site, build check, browser test | `fixed`. 22 pages are prerendered; the sitemap is made from the pages that were written |
| CODE-02 | `frontend/src/app/paths.ts:11-14`, `scripts/prerender.ts:42,56-59`, `scripts/generate-sitemap.ts:10-13` | Addresses are written without the final `/` (`/team`). The server redirects each one to `/team/`, so menu links, sitemap, canonical and language links all point at a redirect | The form with `/` everywhere | Live site; build check: 21 of the 22 sitemap addresses redirect or answer 404 | `fixed` |
| CODE-03 | `frontend/src/lib/seo/useDocumentMeta.ts:40` | The canonical address depends on how the page was opened: `/team/` after a direct visit, `/team` after a click | Always the form with `/` | Browser test | `fixed` |
| CODE-04 | `frontend/src/app/Layout.tsx:37`, `scripts/prerender.ts:47` | Whoever enters the site at `/en/` sees "Home" underlined as the current page for the whole visit, next to the real one. The page is built for `/en` but served at `/en/` | The same form of the address in the build, the menu and the language switch (tried) | Browser test | `fixed` |
| CODE-05 | `frontend/src/app/router.tsx:18` | `/index.html` opens as Home and then turns into "Sayfa bulunamadı". Lighthouse in CI uses exactly this address (INF-02) | Change the address to `/` before the site starts (tried) | Browser test | `fixed` |
| CODE-06 | `frontend/src/app/paths.ts:8,18` | `/EN/team` in capitals shows an English menu with Turkish text, and the language switch leads back to the same page | Do not distinguish capitals and small letters here | Browser test | `fixed` |
| CODE-07 | `frontend/src/pages/ProjectDetail.tsx:20` | All project pages carry the club's general description, so search results cannot tell them apart | The summary of the project | Read in the code | `fixed` |
| CODE-08 | `frontend/package.json:8` | `404.html` is a copy of the empty page. An unknown address stays blank until JavaScript has loaded, and nothing tells search engines to leave it out | Build this page like the others, with `noindex` | Read in the code and in the build | `fixed`. Own page with `noindex`, in both languages after loading |
| CODE-09 | `frontend/src/entry-server.tsx:12-13` | A page that crashes while the build prepares it is published with the error text on it, and the build stays green | Stop the build when a page reports an error (tried) | Tested with a deliberate fault in the Team page | `fixed` |
| CODE-10 | `scripts/prerender.ts:62-66` | Title and description are inserted with a replacement in which `$&` or `$1` has a special meaning, and a missing place goes unnoticed. No effect today | Insert the text as it is, and stop when the place is missing | Read in the code | `fixed` |
| CODE-11 | `frontend/src/app/router.tsx:1` | The comment says one line is enough for a new page. The page list of the build, the sitemap, the menu and the text files are needed too. If the build list is forgotten, the page answers 404 although the build is green | One shared list of pages; stop the build when a page file is missing | Read in the code | `fixed`. Another way: the list is `pages()` in `frontend/src/entry-server.tsx`, and the build check fails when a link leads to a page that was not written. The comment in `frontend/src/app/router.tsx` names all places |

---

## 2. Moving around, language and theme

| ID | Where | What is wrong, and what people notice | What is right | Verified by | Status |
|---|---|---|---|---|---|
| CODE-12 | `frontend/src/app/Layout.tsx:50-54` | A new page does not open at its top. On a phone, "Sponsor ol" at the end of Home opens the very end of the Sponsors page: visitors see a grey note and the footer. At 1440 px the page opens 190 px down | Scroll to the top on a new page, but not after "back" and not for the language switch (tried). See the note below | Browser tests at 390 and 1440 px | `fixed`. With `<ScrollRestoration />` after all, see the note below |
| CODE-13 | `frontend/src/app/Layout.tsx:50` | After a page change the keyboard position is lost, and screen readers are told nothing | Move the focus to the page content (tried, but not with a screen reader) | Browser test: the focus falls back to the whole document | `fixed`. Not tried with a real screen reader |
| CODE-14 | `frontend/src/app/Layout.tsx:19-21`, `frontend/src/lib/i18n/useBi.ts:5`, `frontend/src/lib/i18n/useLocalized.ts:7`, `frontend/src/pages/History.tsx:12,16` | After a language switch the page mixes both languages for about 70 ms: some texts follow the address, others a setting that changes later | Only the address decides the language (tried) | Browser test | `fixed` |
| CODE-15 | `frontend/src/styles/global.css:13` | With the light theme chosen on a computer set to dark, scrollbars and form controls stay dark | Set `color-scheme` for each theme | Browser test | `fixed` |
| CODE-16 | `frontend/src/components/ThemeToggle.tsx:17-18,33` | The theme button is built for the light theme and corrects itself after loading. It misses a change of the system theme while the page is open. It also tells its state twice: as "pressed" and in a changing label | Follow the system theme until a choice is made; a changing label without "pressed" | Read in the code; the second point was simulated in the browser | `fixed` |
| CODE-17 | `frontend/src/components/LangToggle.tsx:16-18` | The language switch reads the browser's storage while it is drawn. `CONVENTIONS.md` § 3 forbids this, because the built page and the browser can then differ | Not needed: the red block also slides when only the language changes (tried) | Read in the code | `fixed` |
| CODE-18 | `frontend/src/app/router.tsx` | After an update of the site, a tab that is still open asks for files that are gone. The visitor gets the raw message "Unexpected Application Error!" | Reload once, then show a clear message (reload tried) | Browser test with a blocked file | `fixed`. One reload, then a message with a button inside the page frame |
| CODE-19 | `frontend/src/main.tsx:15` | If a page file is missing on the first visit, the page is visible but nothing reacts, not even the theme button | The same reload (tried) | Browser test without the Team file | `fixed`. If the reload does not help, the prerendered page stays readable |
| CODE-20 | `frontend/vite.config.ts:7`, `frontend/src/lib/data/static.ts:23-26` | The build time is written into the main file, so every publication renames all JavaScript files, even when only a document changed. Returning visitors load everything again (134 KB compressed), and open tabs run into CODE-18 | Leave the build time out; nothing uses it | Two builds of the same source gave different names, with a fixed value the same names | `fixed` |
| CODE-21 | `frontend/src/pages/Team.tsx:26-35`, `frontend/src/components/SectionIndex.tsx:17-24` | On tall screens the wrong section is marked. Team: a tap on "Mezunlar" marks "PR" (820×1180, 1920×1080, 2560×1440). Home, left list: "Ekip" marks "Destekçilerimiz" | One shared rule. At the end of the page, mark the section that was clicked, otherwise the last one (tried). "End of the page = last section" alone is not enough: it marks "Mezunlar" after a click on "PR" | Browser tests; correct at 1440×900 and 390×780 | `fixed` |
| CODE-22 | `frontend/src/pages/Team.tsx:47` | On phones the Team strip glides even for visitors who have switched animations off | Jump instead of gliding in that case | Read in the code | `fixed` |
| CODE-23 | `frontend/src/lib/data/hooks.ts:6`, `frontend/src/pages/ProjectDetail.tsx:19-23` | Every project opened from the list first shows only "Yükleniyor" for about 70 ms, although the data is already there. The page shrinks from 1812 to 900 px for that moment | Take the project from the list (tried) | Browser tests | `fixed` |
| CODE-24 | `frontend/src/app/router.tsx` | The browser console warns "No `HydrateFallback` element provided" on project pages | Goes away with CODE-01 | Browser scan, 13 page views | `fixed` |

> ⚠️ **CODE-12: `<ScrollRestoration />` works only together with router links.** The code report and the design report tried it with the plain `<a href="#…">` links of commit `bb18ab4` and advised against it: a link inside a page landed in the wrong place, "back" no longer worked between the sections of Team, and the language switch jumped to the top. Since 2026-12-30 every link inside a page is a `<Link to="#…">`, and with that it works. Tested: a new page opens at its top, "back" returns to the old place, links from other pages reach their section, the language switch keeps the place. Never write a plain `<a href="#…">` for a link inside a page.

---

## 3. Content and data

| ID | Where | What is wrong, and what people notice | What is right | Verified by | Status |
|---|---|---|---|---|---|
| CODE-25 | `frontend/src/pages/Home.tsx:16-20` | The three aircraft on Home are written into the code, in another order than in `content/projects`. A change in the content file does not reach Home | Facts and photo descriptions in `content/projects`, used by both pages | Read in the code | `fixed` |
| CODE-26 | `frontend/src/pages/Home.tsx:67-87`, `frontend/src/pages/Team.tsx:52-99`, `frontend/src/pages/Projects.tsx:23`, `frontend/src/pages/Sponsors.tsx:42-49` | Most page texts are inside the components. `README.md:29`, `ARCHITECTURE.md:30,717` and `ROADMAP.md:83` place them in the text files | The text files, as documented | Read in the code | `fixed`. One text file per page and language; a misspelled key fails the type check |
| CODE-27 | `frontend/src/lib/data/static.ts:13`, `frontend/src/pages/Team.tsx:146-153` | Alumni can never appear. Editors are told to enter them with `"active": false`, and the site drops exactly those. The table shows four filler rows instead | Keep everyone in the data and separate them on the page | Read in the code | `fixed` |
| CODE-28 | `frontend/src/pages/Team.tsx:69-77` | The first real member would appear as a plain bulleted line "name, role" above the team photo, and all placeholder boxes would stay. Photo, department and the lead mark are not used | Put each person into the department; placeholders only for what is missing | Dummy entries in the browser | `fixed`. Tried with sample people |
| CODE-29 | `frontend/src/pages/Home.tsx:121` | The captain boxes on Home never look at `content/team`: they stay empty even when the captains are entered | Read the captains from `content/team` | Read in the code | `fixed`. Tried with sample people |
| CODE-30 | `frontend/src/pages/History.tsx:16,20-38` | The first real event would appear as "1. date title", without its text, photo and source, and the placeholder plan would stay. West of Greenwich the date would be one day early | One ruled row for each event with all its fields; dates counted in UTC | Dummy entries in the browser; the date was read in the code | `fixed`. Tried with sample events |
| CODE-31 | `packages/shared/src/history.ts:7` | An event needs an exact day, but for the founding of the club only years are known. Entering it would show an invented day | Allow a year alone | Read in the code | `fixed`. A day, a month or only a year |
| CODE-32 | `frontend/src/lib/data/static.ts:12-15` | The content is used without the default values of the schema. No project has `links`, although the type promises it: the first page that reads `links.youtube` would crash | Fill in the default values when the content is loaded | Tested: `TypeError` | `fixed` |
| CODE-33 | `packages/shared/src/` | Editors can fill in fields that no page shows: projects `year`, `tags`, `links` and every `status` except `concept`; team `bio` and `links`; history `source` and `imageUrl`; sponsors `tier`. Build stages and a photo gallery have no field at all | Show each field or remove it | Searched in the code | `fixed`. `year`, every `status`, project links and the `source` of an event (web addresses only) are shown. `tags`, `bio`, the links of members and `tier` are not, and the schemas say so. Build stages and a photo gallery still have no field; the gallery waits for photos (H48) |
| CODE-34 | `frontend/src/entry-server.tsx:16` | Phase 2: with `VITE_DATA_MODE=api` the build cannot prepare the pages, because it does not know where `/api/projects` is. Changes made in the panel would also wait for the next build | Give the build the full address of the backend, and build again after a change | Simulated: "Failed to parse URL from /api/projects" | `open`. Phase 2; noted in `docs/system/ARCHITECTURE.md` § 4.1 |
| CODE-35 | `frontend/src/lib/data/api.ts:17-22` | Phase 2: the request for a single project goes out without the sign-in data and handles errors in its own way | One function for all requests | Read in the code | `fixed` |

---

## 4. Checks, sponsors and leftovers

| ID | Where | What is wrong, and what people notice | What is right | Verified by | Status |
|---|---|---|---|---|---|
| CODE-36 | `scripts/validate-content.ts:10-11`, `packages/shared/src/` | The content check accepts mistakes: a misspelled field, the same `slug` twice, an image that does not exist, a path without the first `/`, text in one language only, a `javascript:` address, an id with spaces, an extra `email` or `phone`. A missing comma ends in a technical message without the file name and stops the other checks. Started from another folder, the check fails | Strict schemas (tried: the content of today passes), a test for duplicates, files and both languages, and one clear message for each file | Tested, all accepted | `fixed` |
| CODE-37 | `scripts/check-budgets.ts` | Only the hero video has a size limit. The photo limits in `README.md:133-138` are not checked | Check them here too | Read in the code | `fixed` |
| CODE-38 | `frontend/src/pages/Sponsors.module.css:9` | Five logos do not fit into the strip that should show five: 4.67 fit at 1440 px, 4.94 at 1024 px. Not visible yet with three logos | Take the width from the strip itself, `100cqi` (tried: exactly 5, on phones 2.3) | Measured | `fixed` |
| CODE-39 | `frontend/src/pages/Sponsors.tsx:32` | A sponsor's web address would open in the same tab, while all other outside links open a new one. No sponsor has an address yet | A new tab here too | Read in the code | `fixed` |
| CODE-40 | several files | Unused code: `isLanguage`, `lang`, `Lang`, `meta()`, the text keys `langSwitch` and `pages.home.title`, the values `--header-height`, `--measure`, `--brand-black` and `--brand-white`, styles of removed parts in `frontend/src/pages/Home.module.css:10,17,35,54,89-91` and `frontend/src/pages/Team.module.css:6`. One duration is written as `0.2s` instead of the shared value (`frontend/src/pages/Team.module.css:60`) | Remove what nothing uses. DES-01, DES-17 and DES-43 need some of the values | Searched in the code | `fixed` |
| CODE-41 | `frontend/src/pages/Home.tsx:114,127`, `frontend/src/pages/Home.module.css:89`, `frontend/src/pages/Team.module.css:1`, `frontend/src/lib/i18n/useBi.ts:1`, `frontend/src/lib/i18n/useLocalized.ts:4`, `frontend/src/styles/global.css:2`, `packages/shared/src/common.ts:6`, `frontend/vite.config.ts` | Comments describe parts that were changed or removed, for example three columns instead of five. `global.css:2` says "Latin only", but a Vietnamese font file is published too. `vite.config.ts` lacks the first-line explanation that `CONVENTIONS.md` asks for | Correct or remove them | Read in the code | `fixed` |
| CODE-42 | `content/projects/index.json:12,25,38` | The aircraft photos are named after the type (`high-wing`, `fixed-wing`, `quadcopter`), not after the project (`bartu`, `canan`, `cenan`) as `CONVENTIONS.md` § 5 asks | Rename the files | Compared | `fixed` |

---

## 5. Checked and fine

These worked at commit `bb18ab4`. The code has changed since, so test a point again before you rely on it:

- The back button returns to the old position on the page, and the language switch keeps it.
- `<html lang>` follows the language switch, and an unknown project gets the title "page not found".
- Both language files have the same keys, and no key that the code uses is missing.
- No undefined colour or size value, no unknown class name, no raw colour outside `tokens.css`.
- The files sent to the browser contain neither Zod nor panel code.
- All content images exist and are smaller than the limits in the README.
- Lint, type check, content check, media check and build pass. `scripts/` passes a strict type check too, and extra lint rules (accessibility, imports, promises) found nothing new.
- The console shows no other message than CODE-24.

**Not tested:** Chrome, Safari, real phones, a screen reader, and the phase 2 data source (`VITE_DATA_MODE=api`) apart from CODE-34.

---

## 6. Sizes after the fixes

Compressed with gzip, 1 KB = 1024 bytes. The limits are in `scripts/check-dist.ts`.

| | Commit `bb18ab4` | 2026-12-30 | Limit |
|---|---|---|---|
| Main JavaScript file | 131.4 | 135 | 140 |
| All JavaScript | 138.2 | 142 | 155 |
| All CSS | 6.8 | 8 | 12 |
| Largest page | 7.5 | 8 | 20 |

---

## 7. Found while fixing

- **A newly typed address opened at an old position.** React Router calls every first page of a visit "default" in the history. After typing a new address in the same tab, the page opened at the scroll position of the page before. Fixed in `frontend/src/main.tsx`: every first page gets its own name. Verified by: browser test.
- **Wrong mark in the menu.** The 404 page and the pages of single projects showed no current menu item or a wrong one. Now "Projeler" stays marked on project pages, and nothing is marked on the 404 page. Verified by: browser test. The one exception, read in the code: an unknown address below `/projects/` still marks "Projeler".
- **Photos of history events had no description.** It was always empty, and there was no field for one. New fields `imageAltTr` and `imageAltEn`, required as soon as `imageUrl` is set. Verified by: content check with wrong and right samples.
- **English messages for Turkish readers.** The messages of the content check for short names, dates, file paths and missing photo descriptions were in English, but students read them. They are in Turkish now, and a missing field says "Bu alan eksik". Verified by: content check with ten deliberate mistakes.
- **No room for wide photos.** The size limit for `frontend/public/images/team/` (150 KB, meant for portraits) would have refused the wide photos of the workshop and the whole team. They have their own folder now, `frontend/public/images/club/`, with 400 KB. Verified by: size check with sample files.
- **Comments on every page.** The comments in `frontend/index.html` were published on every page. The build removes them now. Verified by: build.
- **Doubled slash in an address.** `//team/` showed the page, but its buttons did nothing, and `/en//team/` said "page not found". `frontend/src/main.tsx` now shortens such an address first. Verified by: browser test, before and after.
