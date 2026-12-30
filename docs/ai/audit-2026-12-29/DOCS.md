# Document Findings

Statements in the `.md` files that are wrong, outdated or missing, found on 2026-12-29 by comparing every document with the code, the content, the workflows and the live site.

- **Verified by:** comparing each sentence with the files of commit `bb18ab4`. Anything that was checked in another way says so in its row.
- The columns **"What it says"** and **"What is true"** and the section "Checked and fine" describe commit `bb18ab4` (2026-12-29), the column **"Status"** the state of 2026-12-30. Line numbers are those of that commit.
- **`fixed`** means here: the sentence was changed and compared with the new version of the code.
- **Short names:** the documents are in `docs/system/` (ARCHITECTURE, CONVENTIONS, REPO-MAP), `docs/project/` (ROADMAP, HUMAN-TASKS, GEREKEN-…, RESEARCH-…), `docs/design/`, `docs/guide/` (BASLANGIC-REHBERI, DOSYA-REHBERI, TEST-RAPORU, GOREV-H23-…) and `docs/ai/`. "README" alone is the one in the root folder.
- **"Changes with CODE-…"** means that a fix in the code changed what is true. The sentence was corrected together with that fix.
- What the status words mean: [README.md](README.md#status-words).

---

## 1. Several documents at once

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-01 | `CLAUDE.md:11`, ARCHITECTURE:5, ROADMAP:14-23, TEST-RAPORU:3,24 | The current state: four descriptions, from 10 December, week 1 and 5 December. "No design or content yet" | Online since 2026-12-07 with design, 6 projects, 3 sponsors and page texts. Missing: team members, history, hero video, team photos. One dated block with links to it would be enough | `fixed`. One dated state in `CLAUDE.md`, ARCHITECTURE and ROADMAP; TEST-RAPORU has a note at the top |
| DOC-02 | `CLAUDE.md:14`, `docs/README.md:9` | "README § Where to put your files" | There is no such section. The right ones are "Ne yapmak istiyorsun?" and "İçerik nasıl yazılır?" | `fixed`. Both files name the two real sections |
| DOC-03 | README:29-30, REPO-MAP:148,162,192, DOSYA-REHBERI:126 | All texts of the site are in `common.json`; `useBi` is only for temporary labels | On `main` most page texts are inside the page files. Changes with CODE-26: one text file per page | `fixed`. One text file per page is described everywhere |
| DOC-04 | README:25, REPO-MAP:190 | Projects are edited in `content/projects` | The three aircraft on Home are separate, in `Home.tsx`. Changes with CODE-25 | `fixed`. Home reads `content/projects`; the field `featured` is explained |
| DOC-05 | README:190, REPO-MAP:105, `scripts/README.md:10`, DOSYA-REHBERI:115,156 | Every public page is prerendered | Five pages in two languages, not the project pages. Changes with CODE-01 | `fixed`. 22 pages and `404.html` |
| DOC-06 | README:23, CONVENTIONS:100, DOSYA-REHBERI:99, HUMAN-TASKS:49 | Logo files `logo.svg`, `logo-mono.svg`, and `favicon.svg` in `brand/` | `brand/turan-dark.svg` for the light theme, `brand/turan-light.svg` for the dark one. The favicon is one folder higher | `fixed` |
| DOC-07 | CONVENTIONS:71, REPO-MAP:155, DOSYA-REHBERI:123, `frontend/README.md:10`, ROADMAP:81,82,127 | A folder `features/` holds the large sections | It does not exist. The sections are in the page files | `fixed`. The folder is described as planned for the member panel |
| DOC-08 | README:34, BASLANGIC-REHBERI:48,80 | The top line in Actions is green: everything is fine | One push starts two runs, CI and Deploy. Both lines must be green | `fixed`. There is only one line now, "Check and publish" |
| DOC-09 | README:140, BASLANGIC-REHBERI:96 | The check tells you which field is wrong | Not for a missing comma, quote or bracket: then a technical message appears. Changes with CODE-36 | `fixed`. README explains how to read the message. A missing comma or quote gives the text "JSON okunamadı" |
| DOC-10 | CONVENTIONS:98, GEREKEN-GORSELLER:5,15,41 | Sponsor logos are `.svg`; "if there is a sponsor" | Three sponsors, all with `.png`. The example path in CONVENTIONS lacks `images/`. A logo must be readable on light and dark | `fixed`. `.svg`, or a large transparent `.png`, if possible one for light and one for dark ground; `logoGround` is explained |
| DOC-11 | CONVENTIONS:101, GEREKEN-GORSELLER:46 | One share card per page, as `.png` | None on `main`. Changes with DES-08: one `.jpg` for all pages | `fixed`. One share picture for all pages, `og/home.jpg` |
| DOC-12 | REPO-MAP:125, DOSYA-REHBERI:105 | A wrong `CNAME` file takes the site offline | GitHub ignores the file when a workflow publishes the site; the address is set in the repository settings (GitHub documentation, not tried here) | `fixed`. GitHub's behaviour is from its documentation, not tried here |
| DOC-13 | REPO-MAP:126,127, DOSYA-REHBERI:106 | The favicon is temporary | It is final since 2026-12-08. `turanicon.svg` and `turkishflag.svg` are missing in both lists | `fixed` |
| DOC-14 | HUMAN-TASKS:16, ROADMAP:3, DOSYA-REHBERI:52 | Tasks "H1…H41", "H1–H27" | H0 to H48. H34 was deleted | `fixed`. H0 to H48; the number H34 is not used again |
| DOC-15 | ARCHITECTURE:245, `content/README.md:10`, REPO-MAP:91, DOSYA-REHBERI:75 | Sponsors come "when the time comes" and appear by level on the Sponsors page | Three are online since 2026-12-29, on Home too. The level is stored but not shown | `fixed` |
| DOC-16 | CONVENTIONS:9-21,110, `design/README.md:5` | The folder list | `design/` and its archive of removed experiments are missing | `fixed` |
| DOC-17 | `docs/README.md:19-42`, DOSYA-REHBERI:43-64 | The list of all documents | `GEREKEN-GORSELLER.md` and `GEREKEN-METINLER.md` are missing | `fixed`. With links to every document |
| DOC-18 | `docs/design/DESIGN.md:57`, AI-PATTERNS-TO-AVOID:110, ROADMAP:93 | Screen widths to check: two different lists | One list, with 1024 px: the photo in "Biz kimiz" is tall and narrow there | `fixed`. The only list is in `docs/design/DESIGN.md`, the others point to it |
| DOC-19 | `docs/design/DESIGN.md:39`, HUMAN-DESIGN-PRINCIPLES:78,103 | Lines up to `65ch` have about 60–70 characters | In our font `65ch` is about 88 characters. 60–70 characters are `44ch` to `52ch` (measured on the site's texts) | `fixed`. `--measure` (`50ch`), with the reason |
| DOC-20 | `docs/design/DESIGN.md:34`, AI-PATTERNS-TO-AVOID:31,35,127 | Number font (mono): "never for labels" in one, "for labels" in the other | One rule. The site breaks the first one in two places (DES-24, DES-25) | `fixed`. One rule: mono only for numbers and dates |
| DOC-21 | HUMAN-TASKS:109, GEREKEN-METINLER:55, AI-PATTERNS-TO-AVOID:117 | No e-mail address in the repo; "e-mail or form" for sponsors; no form before phase 2 | Together they forbid every answer except Instagram. A [decision for the club](README.md#decisions-for-the-club) | `needs the team`. H31 now includes the choice of the contact; until then it is Instagram |
| DOC-22 | HUMAN-TASKS:81, AI-PATTERNS-TO-AVOID:112 | Sponsor logos only with written permission; H16 is open | Three logos are online. Nobody has recorded the permission | `needs the team`. H16 now asks for the written permission of the three sponsors |
| DOC-23 | HUMAN-TASKS:64, AI-PATTERNS-TO-AVOID:90,128,153 | H19 holds back the launch until no placeholder is left | H19 itself does not say so | `fixed`. H19 says it itself and names the pages with fewer than three facts (History, CNC) |
| DOC-24 | HUMAN-TASKS:82, ROADMAP:124 | Phase 2 uses Docker and nginx | Caddy or nginx is still to be decided (K2). The ROADMAP row has five cells in a table of four, so its last cell is cut off | `fixed`. Both say "reverse proxy" and leave the choice open (K2); the row has four cells |
| DOC-25 | ARCHITECTURE:41, GOREV-H23:55 | The open question of a 3D hero is in ARCHITECTURE § 10 | § 10 does not contain it. It is decision 14 in § 2 and question K10 | `fixed`. Decision 14 and question K10 point to each other |
| DOC-26 | texts with "§" | Facts are supported by the club bylaws | That document is deliberately not in the repo, so a reader cannot check them; ask R1 | `kept on purpose`. Three documents now say "ask R1", and the log says that its § numbers mean the bylaws |
| DOC-27 | public documents | – | Personal data in public docs: the team decides (H22) | `needs the team`. H22. Nothing was changed |

---

## 2. `CLAUDE.md`

Outdated facts in this file (state, commands, names of sections) were corrected on 2026-12-30. The three contradictions between rules (DOC-28 to DOC-30) wait for the owner.

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-28 | 40-45, 91-97 | When to use Superdesign | Not used in this project (line 121, ARCHITECTURE § 11) | `needs the team`. A rule in `CLAUDE.md`, only the owner changes it |
| DOC-29 | 33-38, 99-103 | Taste Skill for art direction | Not used for direction (ARCHITECTURE:259, `docs/ai/SKILLS.md:33`) | `needs the team`. A rule in `CLAUDE.md`, only the owner changes it |
| DOC-30 | 119, 120 | Hallmark's Floor rules are "non-negotiable" | The next line ranks them below `DESIGN.md` | `needs the team`. A rule in `CLAUDE.md`, only the owner changes it |
| DOC-31 | 15 | What `npm run check` does, "before every commit" | Prerendering is missing in the list. README:188 says "before every push" | `fixed`. `CLAUDE.md` and README now say the same |

---

## 3. `README.md` and `docs/README.md`

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-32 | README:5 | The preview comes "yakında" | Online since 2026-12-07 | `fixed` |
| DOC-33 | README:15 | You only have to be signed in to GitHub | Write access to the repo is needed too | `fixed`. Write access comes from R1 |
| DOC-34 | README:26 | How to enter department, photo and alumni | The Team page shows none of them. Changes with CODE-27 and CODE-28 | `fixed` |
| DOC-35 | README:28,122 | "Upload the logo first" | The required field `tier` is not explained, and there is no example for a team member or a sponsor | `fixed`. Examples for a project, a member, an event and a sponsor; all four pass the content check |
| DOC-36 | README:39 | Add the YouTube link to the project | No page shows it (CODE-33) | `fixed`. The project page shows the link now |
| DOC-37 | README:123-129 | The list of content fields | Missing: `year`, `status`, `published`, `sort`, `photoUrl`, `logoUrl`, `imageUrl`, `tier`. Changes with CODE-25 and DES-01: new fields | `fixed` |
| DOC-38 | README:148 | A red check stops the update of the site | Only a content error, a hero video above 2 MB or a failed build stops it (INF-01) | `fixed`. With the new workflow a red check stops the publication |
| DOC-39 | README:190 | Test with `npx vite preview` | From the root folder it answers 404 for every address (tested). `npm run preview -w frontend` works | `fixed`. `npm run preview -w frontend` |
| DOC-40 | `docs/README.md:9` | R4 adds content | R4 collects, R1 and R2 enter it (ARCHITECTURE:637) | `fixed` |
| DOC-41 | `docs/README.md:23,36` | ROADMAP covers "weeks 1–7"; the folder name `guide/` stands twice in one row | It goes on to the panel (week 8) and the member apps. Small | `fixed` |

---

## 4. `docs/system/`

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-42 | ARCHITECTURE:1,16 | "TURAN UAV", "the Turan İHA (UAV) Club" | Full name since 2026-12-10: Turan Havacılık ve Bilişim Kulübü | `fixed` |
| DOC-43 | ARCHITECTURE:30,717 | One group of texts per page; real texts in the text files | Not on `main`. Changes with CODE-26 | `fixed`. By the code: decision 3 is true again |
| DOC-44 | ARCHITECTURE:50-76 | The folder tree | Lists folders and a backend workspace that do not exist. `scripts/` and `docs/guide/` are missing | `fixed`. What is only planned for phase 2 stands in a sentence below the tree |
| DOC-45 | ARCHITECTURE:86 | Phase 1: React shows the content files | Ready-made HTML comes first, then React takes over | `fixed` |
| DOC-46 | ARCHITECTURE:103,129,133-136 | `project()` always returns a project; fields `_tr`, `_en`; field lists | It can return `null`. The fields are `titleTr`, `titleEn`. Missing in the lists: `department`, `lead`, `graduationYear`, `source` and the ids | `fixed` |
| DOC-47 | ARCHITECTURE:111,113 | Both data sources return the same types; moving to the server is only a setting | CODE-32, CODE-34 and, on `main`, CODE-25 are exceptions | `fixed`. The exceptions are described in § 4.1. Their cause, CODE-34, stays open until phase 2 |
| DOC-48 | ARCHITECTURE:200 | Copy `index.html` to `404.html` | It has to happen before prerendering. Changes with CODE-08: the page is built on its own | `fixed` |
| DOC-49 | ARCHITECTURE:202 | Security headers come with the server | Note for that day: they must allow the theme script in `index.html` and the CSS inside the pages | `fixed`. Noted in § 8 |
| DOC-50 | ARCHITECTURE:211 | nginx: `try_files $uri /index.html` | `index.html` is the finished Home page now, so every other address would show Home. First `$uri/index.html`, then `/404.html` | `fixed`. Not tried on a server |
| DOC-51 | ARCHITECTURE:222-227 | The quality gates | Partly a plan: see INF-02, INF-03, INF-05, INF-06, INF-07. The anti-slop gate does not run either | `fixed`. § 9 describes what runs and what does not |
| DOC-52 | ARCHITECTURE:229, HUMAN-TASKS:39 | "`main` is not used"; share the link of the old branch | Every push to `main` publishes since 2026-12-10 | `fixed`. H28 gives the normal link and `main` |
| DOC-53 | ARCHITECTURE:288 | The table of phases | It does not say what is done. Open in week 4: anti-slop gate, axe-core, JavaScript limit, share card, three-facts check | `fixed` |
| DOC-54 | ARCHITECTURE:317,1017-1023 | The log is "newest first" | Both entries of 2026-12-29 are at the end. The sponsor logos on Home, from the same day, have no entry | `fixed`. Order corrected; the missing entry was added and is marked as added later |
| DOC-55 | ARCHITECTURE:333-335 | "§ 4.1", "§ 10.3" … | They mean the club bylaws but read like sections of this document | `fixed` |
| DOC-56 | ARCHITECTURE:137,239,377,671 | Three roles; "add the DNS entry"; "entries above" | Five roles are planned (H36); the entry exists since 2026-12-07; the entries are below. Small | `fixed`. Advisor and alumni are named as planned roles; H36 confirms the list |
| DOC-57 | CONVENTIONS:42 | Only `docs/guide/` and the README are Turkish | The two GEREKEN lists in `docs/project/` are Turkish too | `fixed` |
| DOC-58 | CONVENTIONS:80 | Every `id` follows the rule and exists once | Not checked for history and sponsors. Changes with CODE-36 | `fixed`. The content check finds double ids now |
| DOC-59 | CONVENTIONS:94, ARCHITECTURE:365 | A project photo has the name of the project | Not today, see CODE-42. Changes with that fix | `fixed`. By the code: the photos have the names of the projects |
| DOC-60 | CONVENTIONS:103 | A folder in `public/` with the name of a page would redirect | The rule is right, the reason has changed: the build writes each page into such a folder | `fixed` |
| DOC-61 | CONVENTIONS:117 | Commit titles have at most 72 characters | 39 of 132 are longer. Small | `open`. The rule stays for new commits; old titles cannot be changed |
| DOC-62 | REPO-MAP:18,19,29,113,114,118,139,142,160,177-182, DOSYA-REHBERI:119,158-166 | Descriptions of single files | Incomplete: build steps, footer links to Git and Planka, theme switch, `app/links.ts`, ignored folders. The deploy does not wait for CI | `fixed` |
| DOC-63 | REPO-MAP:153,154 | `PagePlan` on inner pages, `Slot` on Home | `PagePlan` on History and project pages, `Slot` on Home and Team | `fixed` |
| DOC-64 | REPO-MAP:193,195 | Steps for a new page and for a new address | Texts in both languages and `prerender.ts` are missing. Changes with CODE-11 and INF-20: fewer steps | `fixed` |

---

## 5. `docs/guide/` and folder READMEs

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-65 | BASLANGIC-REHBERI:86 | "`main` dalına push yapma" | Lines 22 and 78 tell people to do exactly that. Meant is: not without a green check | `fixed` |
| DOC-66 | BASLANGIC-REHBERI:55 | Windows: install Node and start | The build needs commands that Windows lacks. Changes with INF-17 (not tested on Windows) | `fixed`. The guide says that the commands were not tried on Windows |
| DOC-67 | BASLANGIC-REHBERI:104-110 | File names | Not clickable, although CONVENTIONS:41 asks for links. Small | `fixed` |
| DOC-68 | DOSYA-REHBERI:27,28,31 | R3 and R4 work in these folders | They do not use GitHub (ARCHITECTURE:637) | `fixed` |
| DOC-69 | TEST-RAPORU:3,24,36,39,110,114,124,151,170,178-181,187 | No design, no content, 10 addresses, Pages switched off, first publication waiting | A report from 5 and 7 December. Its own § 5b says the site is online. Today 22 addresses. A note at the top would be enough | `fixed`. Dated note at the top; the report itself is unchanged |
| DOC-70 | GOREV-H23:54,74,78 | H26; "K1–K9" | H26 is part of H47; there are ten questions, K1–K10 | `fixed` |
| DOC-71 | GOREV-H23:15,38,59 | Where Planka runs; "send the output" | Lines 15 and 38 contradict each other. The step should say that its output must not go into the public repo | `fixed`. The guide now asks R1 whether the server planned in ARCHITECTURE § 8 is this machine |
| DOC-72 | `content/README.md` | The fields of each content file | It does not say which fields the site does not show (CODE-33) | `fixed` |
| DOC-73 | `design/archive/experiments/README.md:12,14` | All experiments need `useScrollProgress.ts` | Only `TeamAssembly`, `BlueprintDraw` and `Takeoff` do | `fixed` |

---

## 6. `docs/design/` and `docs/ai/`

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-74 | `DESIGN.md:5,49-51` | Colours and logo are pending; signal colour `--color-accent`; the focus colour contrasts with everything | Both exist since 2026-12-08. The name is `--color-signal`. The focus colour is weak on red (1.4:1); it works because the ring stands 2 px outside. Several values are missing in the table | `fixed` |
| DOC-75 | `DESIGN.md:29-30` | The table of fonts | It is shown as running text, because the empty line before it is missing | `fixed` |
| DOC-76 | `DESIGN.md:56,58` | Page width `72rem`, corner radius 4 px | `76rem`, from 1600 px `84rem`; 2 px | `fixed` |
| DOC-77 | `DESIGN.md:3,58,66` | Every decision is recorded here first | Header, Team strip and Sponsors page (28 and 29 December) are only in the log. The margin lists exist only on Home | `fixed`. New section "Page parts" in `docs/design/DESIGN.md` |
| DOC-78 | AI-PATTERNS-TO-AVOID:48,76,105,157,181, HUMAN-DESIGN-PRINCIPLES:99 | The flight path is the one movement on the site | Removed on 2026-12-18 | `fixed` |
| DOC-79 | AI-PATTERNS-TO-AVOID:23,24,36,43,101 | Numbered catalogue, results table, old greys | No longer on the site; the page colour is `#F3F3F3` | `fixed` |
| DOC-80 | AI-PATTERNS-TO-AVOID:109,113,116,129,143 | The hero is a real video; every page has its own description; addresses answer 200; visitors see no technical notes; the anti-slop gate runs | None of this is true today (H13, CODE-07, CODE-01, COPY-06, DOC-51) | `fixed`. The sentences are true now, or say what is still missing (hero video, `sloplint` by hand) |
| DOC-81 | AI-PATTERNS-TO-AVOID:132 | A search command | The `\|` signs split the table row, so half of the command is lost on screen. The search itself finds nothing | `fixed`. The command is gone; `npm run check:dist` does this search |
| DOC-82 | AI-PATTERNS-TO-AVOID:147,196 | Self-audits of the site; the margin lists do not exist without JavaScript | The audits describe parts that were removed since; a note is missing. The lists are in the HTML and only hidden | `fixed`. Dated note above the self-audits |
| DOC-83 | HUMAN-DESIGN-PRINCIPLES:98,105 | Remove the data bar; H9 is open | Removed on 2026-12-10; H9 is done | `fixed` |
| DOC-84 | DESIGN-REFERENCES:68-75,82 | What to borrow: badge, statistics, two actions, a scroll scene | Later decisions went the other way; a note is missing | `fixed`. Note above the list, and the last line of § 5 |
| DOC-85 | PRODUCT:21,26 | Sponsors contact the team; content comes from Instagram, photos and videos | There is no contact on `main` (DES-07). The club bylaws are a source too | `fixed`. Contact: Instagram until H31 |
| DOC-86 | SKILLS:3,9,10,18-20 | Checked on 2026-12-05; ten genre packs to choose from; Superdesign as a tool; taste-skill for art direction | Superdesign and nine of the packs are switched off. Line 33 says that taste-skill does not decide the direction | `fixed` |
| DOC-87 | SKILLS:12 | The list of plugins | `frontend-design` 1.1.1, installed on 2026-12-28, is missing | `fixed`. Also noted: Impeccable is installed twice (4.13.1 and 4.13.2) |

---

## 7. `docs/project/`

| ID | Where | What it says | What is true | Status |
|---|---|---|---|---|
| DOC-88 | ROADMAP:38-62 | The order of the tasks | H7 and H8 are done; H14, H17 and H41 were dropped; H26 is part of H47; "H35 roles" should be H36; H30, H45, H47 and H48 are missing | `fixed`. The row numbers are unchanged |
| DOC-89 | ROADMAP:70-72,80,84,90,91,94,101,102,118,126,154,164,165 | The single steps | Several are done, shelved or changed, for example the results table, the countdown and phase 2, which is on hold | `fixed` |
| DOC-90 | ROADMAP:83,110 | No fixed texts in components; every address answers 200 | Not on `main`: CODE-26, CODE-01 | `fixed`. True with the new code |
| DOC-91 | ROADMAP:10 | Weeks 1 to 7 | No document gives dates. Counted from 5 December, week 4 ends on 1 January 2027; the owner should confirm | `needs the team`. ROADMAP now gives the dates, counted from 5 December and marked "to be confirmed by the team" |
| DOC-92 | HUMAN-TASKS:23,29,31,66 | P0: "the site is not online yet"; P1 for weeks 1–2; H20a after H4 | P0 is done. H10, H11, H13 and H22 are still open in week 4. H20a can start | `fixed` |
| DOC-93 | HUMAN-TASKS:51,53,54,72 | H9, H12 open; H11 looks for a source for 2021; H45 checks "the two live texts" | H9 is done and H12 mostly. There is no public source for 2021; the club's own statement counts. Many more texts are online now | `fixed` |
| DOC-94 | HUMAN-TASKS:52,88,94,95 | H10 and H30; H31; H32 | H10 and H30 ask for the same list. H31 has another priority in ROADMAP:56. H32 has nothing to collect: there are no results | `fixed`. H10 is leadership and captains, H30 everyone else; H31 and H35 are P2 as in ROADMAP; H32 is on hold |
| DOC-95 | HUMAN-TASKS:83,98 | H24 and H36 are open | Both belong to phase 2. H36 has no place yet for the team captain and the two coordinators | `fixed`. H36 asks where the team captain and the two coordinators fit |
| DOC-96 | HUMAN-TASKS:87 | H29: the current fonts | The row names two different sets. The first one is right | `fixed` |
| DOC-97 | GEREKEN-GORSELLER:3,29 | The list of pictures | Who is responsible is missing (R3, H48), and so are the two coordinators | `fixed` |
| DOC-98 | GEREKEN-GORSELLER:12,14,30, README:136 | Shapes: 3:2 for the workshop, 4:5 for captains; README asks for square team photos | The boxes on the site have other shapes, width to height: the workshop photo 0.56 at 1024 px, 0.92 at 1440 px and 1.12 at 1920 px; the captains on Home between 0.59 and 1.37. Better ask for an almost square workshop photo with the people in the middle, and use 4:5 for the captains | `fixed`. Members square, leadership and captains 4:5, in both lists |
| DOC-99 | GEREKEN-GORSELLER:13,20,21 | Three aircraft photos done; a second photo for each project page | The Bartu photo is too small (DES-05). CNC has no photo. The project page uses the same file | `fixed`. The text is corrected. A larger photo of Bartu still needs the team (DES-05, H48) |
| DOC-100 | GEREKEN-METINLER:19,25-30,41,42,56 | Texts still needed | Names and summaries of all six projects and three sponsors have arrived. Missing: flight controllers, status and year, coordinators and captains, web addresses of the sponsors | `fixed` |
| DOC-101 | RESEARCH-SCHOOL-AND-TEAM:71 | The page title shows the school | It does not (COPY-04, COPY-05). Changes with those fixes | `fixed`. Says exactly which titles and descriptions name the school |
| DOC-102 | RESEARCH-SCHOOL-AND-TEAM:5,51,56,73,76 | Nothing from this note is on the site; ask the school for a correction; "Elektronik"; "school 2020" | Some facts are online and wait for H45. H46 was dropped. "Elektrik-Elektronik". School year 2020–2021. The bylaws are missing in the list of sources | `fixed` |

---

## 8. Sentences that will become wrong with the corrections

**All of these sentences were corrected on 2026-12-30.** They were right for commit `bb18ab4`, so they are not counted as findings.

| Where | What has to change |
|---|---|
| REPO-MAP:79, DOSYA-REHBERI:145 | `packages/shared/src/meta.ts` is gone |
| REPO-MAP:153 | `components/PagePlan.*` is gone |
| REPO-MAP:116, DOSYA-REHBERI:89 | `.oxlintrc.json` is in the root folder and covers the whole repo |
| REPO-MAP:104 | The sitemap lists the pages that were built; the address of the site is in `app/links.ts` |
| REPO-MAP:113,114 | The build no longer needs the 404 copy or `__BUILD_TIME__` |
| REPO-MAP:103, `scripts/README.md:8`, DOSYA-REHBERI:154 | `check-budgets.ts` checks photos, logos and the share card too |
| REPO-MAP:100-105, `scripts/README.md`, DOSYA-REHBERI:151-156 | New scripts: `check-dist.ts`, `check-browser.ts` |
| README:167, `CLAUDE.md:15` | `npm run check` also checks the finished build |
| GEREKEN-GORSELLER:13 | The photos are named `canan`, `bartu` and `cenan` |

---

## 9. Checked and fine

- All links inside the 31 tracked `.md` files lead to an existing file. The 13 upload and edit links in the README point to existing places.
- Every reference to a section, task or question was followed. Only the ones listed above fail.
- The implementation log has 76 entries, no double headings and one break in the order (DOC-54).
- The versions in `docs/ai/SKILLS.md` match what is installed.
- `DESIGN-REFERENCES.md` names and links no site.
- `docs/archive/`, `packages/shared/README.md` and `backend/README.md`: nothing to correct, except the leftovers in § 10.

**Not checked:** how GitHub itself draws the tables, and the three links to the Actions page.

---

## 10. Found while fixing

- **Leftovers in the archived guide for the domain** (`docs/archive/DNS-VE-YAYIN-REHBERI.md`): the rest of a deleted table, and two old steps with a list that repeated the lines above. Removed. Verified by: comparison with commit `bb18ab4`.
