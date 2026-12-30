# Audit of 2026-12-29

A full check of the site, the documents and the infrastructure, done on 2026-12-29 (commit `bb18ab4`) and corrected on 2026-12-30.

**For the next model:** read [`MODEL-HANDOFF.md`](../MODEL-HANDOFF.md) first. It has the current state, the traps and the open tasks. This folder is the evidence behind it.

---

## Files

| File | What is in it |
|---|---|
| [CODE.md](CODE.md) | Faults in the code: addresses, moving around, content, checks. Sizes before and after |
| [DESIGN.md](DESIGN.md) | Layout and accessibility, decisions that must stay, design choices that are still open |
| [COPY.md](COPY.md) | The Turkish and English texts, and the list of words to use |
| [DOCS.md](DOCS.md) | Wrong, outdated or missing statements in the documents |
| [INFRASTRUCTURE.md](INFRASTRUCTURE.md) | Checks, publishing, packages, hosting |
| [SOURCES.md](SOURCES.md) | The web pages behind the advice, and what no official page confirms |

The IDs (CODE-12, DES-07 …) never change, because other documents use them.

---

## Status words

| Word | Meaning |
|---|---|
| `fixed` | Changed, and checked with `npm run check` and `npm run check:browser`. In DOCS.md: the sentence was changed and compared with the new code |
| `open` | Known, not done. The note says why |
| `needs the team` | Only people can decide or supply it |
| `kept on purpose` | Looked at and left as it is |

Findings on 2026-12-30:

| File | Findings | `fixed` | `open` | `needs the team` | `kept on purpose` |
|---|---|---|---|---|---|
| [CODE.md](CODE.md) | 42 | 41 | 1 | 0 | 0 |
| [DESIGN.md](DESIGN.md) | 52 | 48 | 1 | 3 | 0 |
| [COPY.md](COPY.md) | 47 | 41 | 1 | 4 | 1 |
| [DOCS.md](DOCS.md) | 102 | 93 | 1 | 7 | 1 |
| [INFRASTRUCTURE.md](INFRASTRUCTURE.md) | 25 | 19 | 2 | 2 | 2 |
| **All files** | **268** | **242** | **6** | **16** | **4** |

Not counted: the design choices J1 to J5 in DESIGN.md, and the lists "Found while fixing".

---

## How it was checked

- Every file was read, and the build was compared with the live site.
- 43 browser tests with axe-core in Firefox. Every page at six widths from 320 to 1920 px: phones in the light theme, tablets and desktops in the dark one. Screenshots from 320 to 2560 px.
- Lighthouse runs on GitHub with every push.
- **Not checked:** Safari, real phones, a screen reader, Windows, link previews inside chat apps.
- The new workflow and Dependabot (INF-01, INF-02, INF-08 to INF-13) can only prove themselves on GitHub: look at the first run of "Check and publish".

---

## Decisions for the club

| Question | Why it matters | Belongs to |
|---|---|---|
| Which official contact do sponsors get, an address or a form? | Until then the Sponsors page leads to Instagram | H31, COPY-46 |
| Do the three sponsors agree in writing that the site shows their logos? Can they send their web addresses, and logo files for light and dark ground? | The logos are on the site. Until other files arrive, a plate behind each logo keeps it readable | H16, DES-01, COPY-45 |
| Is it "Melidium Hotel" or "Hotel Melidium"? | The site writes the first, the logo shows the second | COPY-10 |
| Who receives the yearly report about a sponsorship: only the school, or the sponsor too? | The Sponsors page promises the report and does not say who gets it | COPY-02 |
| What does the CNC project do? One sentence is enough | Its page only says that details are coming | COPY-25 |
| Did the club design the airframes of Canan and Cenan itself? | The pages of these two aircraft do not say so until it is confirmed. The general sentence on Home, that students design and build aircraft, rests on the club bylaws | COPY-01 |
| Is the camera drone of the ArUco tests Cenan or a new aircraft? | It has its own project page, which does not say which drone it is | `/projects/quadcopter-aruco/` |
| Is there a larger photo of Bartu, at least 1600 px wide? | The photo on the site is 336×252 px and looks blurred | DES-05, H48 |
| May the draft events in [`RESEARCH-SCHOOL-AND-TEAM.md`](../../project/RESEARCH-SCHOOL-AND-TEAM.md) § 4 go on the History page? Is the version of the club bylaws used for the texts the final one? | History has no events yet, and several texts of the site rest on the bylaws | H11 |
| When does the site launch? | Counted from 5 December, week 4 of the roadmap ends on 1 January 2027, and people, history and hero video are still missing: launch without them, or move the date? | DOC-91, H19, [`ROADMAP.md`](../../project/ROADMAP.md) |
| Is the server planned for phase 2 the one that already runs `git.turanteam.tr`, and does Planka run there too? | The memory it needs depends on it, and the documents contradicted each other | DOC-71, question K1 in [`GOREV-H23-FAZ2-ALTYAPI.md`](../../guide/GOREV-H23-FAZ2-ALTYAPI.md) |
| Should the full names of the four role holders stay in public documents while the consent task is open? | The repo is public | H22 |
| Should search engines find the preview address? | Today nothing stops them. How to hide it: [`MODEL-HANDOFF.md`](../MODEL-HANDOFF.md) M10 | INF-21 |
| Is secret scanning switched on in the settings of the repository? | It warns when a key or password was pushed by mistake. A question for the owner of the repository | INF-22 |
| Four small design choices, J1 to J4: which version do you prefer? | Text sizes and the last links on Home, and "Geçmiş" in the menu while its page is empty | [DESIGN.md § 4](DESIGN.md#4-judgement-calls) |
| May the four rules in `CLAUDE.md` be changed (list below)? | Some of its rules contradict each other, and only the owner should change that file | DOC-28 to DOC-30, INF-18 |

**The four changes in `CLAUDE.md`:**

1. Superdesign is listed as a skill although it is not used.
2. Taste Skill is listed for art direction although [`SKILLS.md`](../SKILLS.md) says that it is not used for that.
3. Hallmark ranks above `DESIGN.md` in one sentence and below it in another.
4. An import line for `AGENTS.md`, so that the two files cannot drift apart.

Photos, names and texts that are still missing are tasks, not questions: see [`HUMAN-TASKS.md`](../../project/HUMAN-TASKS.md).
