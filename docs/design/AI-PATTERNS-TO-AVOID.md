# AI Patterns to Avoid

The traits that make a website look AI-generated, collected from published anti-slop catalogues and design write-ups (2026-12-09), and what this site does instead. Sources are deliberately not named, the same rule as `DESIGN-REFERENCES.md`.

**How to use it:** check every new page or component against this list before it ships. `npm run check` tests a part of it on the finished pages (§ 10); run Hallmark `sloplint` by hand before a release. Priority on conflict: the user's words > `DESIGN.md` > this list.

**The core idea:** one of these traits alone proves nothing, but **a combination of defaults** does. Each trait below has a severity:
- 🔴 **Strong fingerprint:** never use it.
- 🟠 **Common default:** only with a stated reason.
- 🟡 **Weak signal:** fine when it is clearly deliberate.

---

## 1. Colour

| Trait | Why it reads as AI | Severity | Our rule |
|---|---|---|---|
| Purple → blue gradients (hero, buttons, backgrounds) | The default "AI product" palette | 🔴 | No gradients. Brand is red / black / white |
| Framework default palette as brand (indigo, slate) | Copied from tutorials | 🔴 | Colours only from `tokens.css` |
| Neon accents (cyan, green, pink) on near-black | "Hacker terminal" with no identity | 🔴 | One signal colour: red `#FF0000` |
| Glowing coloured shadows / halos | Glow as a fake "premium" effect | 🔴 | No glow, no coloured shadow |
| Gradient text on headings or numbers | Text used as decoration | 🔴 | Solid text only |
| The accent everywhere (headings, icons, borders, buttons) | Nothing stands out any more | 🟠 | Red only for: the current or active control, hover, the skip link and the one action link of a page |
| Pure `#000` / `#fff` with no tonal system | No designed palette | 🟡 | Neutrals are a scale (`#0A0A0A`, `#161616`, `#E9E9E9`, `#F3F3F3`, …) |
| Washed-out grey text on dark or coloured grounds; pastel text on white | Fails contrast | 🔴 | AA 4.5:1 for body text; `--color-signal-text` for small red text |

## 2. Typography

| Trait | Why | Severity | Our rule |
|---|---|---|---|
| Inter / Roboto / system-ui for everything | The default stack | 🔴 | Grotesk display + sans body, mono only for numbers and dates (fonts are temporary, H29; the pairing stays) |
| One weight everywhere; display type at body size | No hierarchy | 🔴 | Large display headlines with tight leading; clear weight steps |
| Title Case On Every Heading And Button | AI writing default | 🟠 | Sentence case in TR and EN |
| Gradient or animated text | Decoration | 🔴 | Never |
| Mono used everywhere for a "tech" feel | Costume, not function | 🟠 | Mono **only** for numbers and dates, never for labels (`DESIGN.md` § Type) |
| Headlines wrapping to 5–6 lines; loose tracking on body text | Untuned defaults | 🟠 | Short headlines; no loosened tracking anywhere |

## 3. Layout and sections

| Trait | Why | Severity | Our rule |
|---|---|---|---|
| Centered hero stack: logo, headline, subline, two buttons, blob | The safe default | 🔴 | Real flight video over the full width; left-aligned title on its own band under it |
| Hero → 3 feature cards → testimonials → pricing → FAQ → footer | Template section order | 🔴 | Each section has its own structure: aircraft rows, department columns, a row of logos, two large action rows |
| Three (or 4×4) identical cards in a row | The most common AI layout | 🔴 | Rows, tables, asymmetric splits; equal grids only for genuinely equal items (members, logos) |
| Cards around everything, cards inside cards | Container reflex | 🔴 | Rules (lines) and spacing separate content; no card shadows |
| One spacing value everywhere; identical dividers between all sections | No rhythm | 🟠 | Spacing scale; dividers vary (thick rule = major section, hairline = row) |
| Full-screen mobile hero hiding all content | Copied desktop pattern | 🟠 | On phones the hero stacks: video, then title, then text |
| Floating decorative shapes / blobs | Filler | 🔴 | No background element at all |

## 4. Components

| Trait | Why | Severity | Our rule |
|---|---|---|---|
| `rounded-2xl` + soft `shadow-lg` on every box | The card reflex | 🔴 | `--radius: 2px`, no drop shadows |
| Glassmorphism (blurred translucent panels) | Fashion default | 🔴 | Never |
| Big icon in a coloured circle above every heading | Template marker | 🔴 | No decorative icons; the heading stands alone |
| Two equal hero CTAs ("Get started" + "Learn more") | No priority | 🟠 | One action per audience, written as a sentence |
| Decorative sparklines / fake charts | Look like data, say nothing | 🔴 | Show only real numbers; leave out what is not known |
| Missing hover / focus / disabled states | Unfinished | 🔴 | Every control has visible focus (`--color-focus`) and hover |
| Modals for everything; default spinners and initials avatars | Defaults left in | 🟠 | Inline states (`QueryState`); real photos with consent |

## 5. Imagery and icons

| Trait | Why | Severity | Our rule |
|---|---|---|---|
| Generic stock photos (handshakes, laptops, smiling people) | No link to the club | 🔴 | Only the team's own photos and videos |
| Emoji as icons or decoration in the UI | Cheap shorthand | 🔴 | None on the site (emoji are fine in internal docs) |
| Mixed icon styles | No system | 🟠 | Almost no icons; the few (theme, arrows) share one stroke style |
| Abstract "tech mesh" backgrounds | Carry no information | 🔴 | Never |
| Product floating on a gradient | Out of context | 🔴 | Aircraft shown in the workshop or in flight |

## 6. Motion

| Trait | Why | Severity | Our rule |
|---|---|---|---|
| Fade-up on scroll on every element | The AI motion default | 🔴 | No motion on scroll. The one signature moment is the hero video (`DESIGN.md` § Direction) |
| Things that animate forever (pulsing dots, spinning rings, bouncing arrows) | Motion with no state change | 🔴 | Nothing moves without input. The one exception, the hero video, gets a pause button |
| Bounce / elastic easing; 600 ms on routine actions | Toy feel | 🟠 | 120–200 ms, ease-out |
| Same `scale(1.05)` hover zoom on every image | Reflex | 🟠 | Hover changes colour or rule, not size |
| Parallax on many layers | Effect for its own sake | 🟠 | None |
| No reduced-motion option | Accessibility failure | 🔴 | Every motion respects `prefers-reduced-motion` |

## 7. Copy

| Trait | Why | Severity | Our rule |
|---|---|---|---|
| "Empower / unlock / transform / leverage / revolutionize" | Filler verbs | 🔴 | Say what the team builds: aircraft, parts, results |
| "Built for modern teams"; generic mission statements | No information | 🔴 | Concrete facts with sources (3 facts per page) |
| Round stats ("10,000+", "100%") | Invented-looking | 🔴 | Exact, sourced numbers or nothing |
| Placeholder names ("Jane Doe", "Acme"), lorem ipsum, stock testimonials | Never replaced | 🔴 | `TODO(content)` and labelled Slot boxes are **temporary**; launch blocks on them (H19) |
| "We are excited to…", welcome throat-clearing | No voice | 🟠 | Direct, short sentences |
| Heading and subheading repeating each other | Padding | 🟠 | The subheading adds a fact or is removed |
| Same "Learn more" button in every section | Lazy labels | 🟠 | Labels name the destination ("Sponsor ol", "Instagram'da takip et") |
| Numbering that implies an order that doesn't exist | Fake structure | 🟡 | Numbers only for real sequences |

## 8. Second research round (2026-12-09): more tells

| Trait | Severity | Our rule |
|---|---|---|
| **Default "AI fonts":** Inter, Geist, **Space Grotesk** | 🟠 | Space Grotesk was our display font until 2026-12-10 (now Archivo). Fonts are temporary (H29): choose a less common grotesk or condensed face for the final version |
| Pure white page with no tonal layering | 🟡 | Page ground is neutral grey `#F3F3F3`; the hero band is `#FCFCFC` and separates by tone |
| Shadows on everything; hover lift / zoom / glow on every element | 🔴 | No shadows; hover only on real controls (colour or underline) |
| Rainbow colour coding (each feature its own colour) | 🔴 | One signal colour |
| Coloured left-border stripe on grey cards | 🟠 | Not used |
| Dot-grid or blurred-orb backgrounds | 🔴 | Not used; there is no background element |
| Sparkle icon for "magic"; fake terminal window as decoration | 🔴 | Not used |
| Total uniformity (same radius, padding and heading size everywhere) | 🟠 | Deliberate exceptions: full-width hero, centred text only on Sponsors, a different structure per section |
| "Everything you need" heading over an icon feature grid; 3-tier pricing | 🔴 | Not used |
| No real proof of the product (no photo, video or demo) | 🔴 | Home shows our three real aircraft. The hero video is still missing (H13) |
| Layout breaking at tablet widths | 🟠 | Check the widths in `DESIGN.md` § Space and layout; `npm run check:browser` does it for every page |
| **Copy:** "It's not X, it's Y"; slogans that fit any company; "Fast ✓ Secure ✓"; em dashes in every paragraph | 🔴 | One sentence only this club could say; numbers or specifics instead of adjectives; varied sentence rhythm |
| "Trusted by" strip without permission; fake testimonials | 🔴 | Sponsor logos only with written permission (H16) |
| Every page has the same title and description | 🟠 | Every page has its own title and description, project pages too; `npm run check:dist` compares them |
| Missing alt text; default file names (`hero-image-1`) | 🟠 | Alt text in both languages on every real image (a project or history photo cannot be entered without it); empty only where the text beside the photo already names it. Descriptive file names (`CONVENTIONS.md`) |
| No privacy / KVKK page on a site with members' names and photos | 🔴 | Privacy note before launch (H22) |
| Broken links, soft 404s, console errors | 🟠 | All 22 pages answer 200. `npm run check:dist` follows every link, `npm run check:browser` reads the console of every page |
| Forms that submit nowhere | 🔴 | No form until it works end to end (phase 2) |
| Narrating code comments shipped in the HTML | 🟡 | The build strips the comments of JSX, CSS and `frontend/index.html` |

## 9. Third research round (2026-12-09): newer tells

Newer lists warn that banning the old defaults just creates **new** shared defaults. These are the ones that apply to a site like ours:

| Trait | Severity | Our rule |
|---|---|---|
| **"Indie pastiche":** warm oatmeal/beige page + serif-and-mono type pairing | 🟠 | Neutral grey ground `#F3F3F3` (changed from warm `#F6F6F3`); no serif display face |
| **Mono "eyebrows":** a tiny uppercase `// 02 — CONFIG` label stacked above a real heading to fake hierarchy | 🔴 | No eyebrow above headings, and no mono label as a heading |
| **Fake telemetry:** "ACTIVE / VERIFIED / SYNCED" badges, live dots on a static page | 🔴 | Removed (status tag 12-09, hero data bar 12-10). Any future figure is allowed **only with real, sourced numbers**; what is not known is left out |
| **Context leakage:** copy that names the tech ("Built with React", "client-side", "no mocks") | 🔴 | Visitors never see stack names, file names, formats or work notes |
| Aurora palette (indigo `#6366F1`, 135° gradient blobs) | 🔴 | Not used |
| Card inception (dense grids of nested cards) | 🔴 | Not used |
| Promo verbs: supercharge, unleash, elevate, seamless, empower; 🚀 ✨ | 🔴 | Not used; `npm run check:dist` searches every finished page for these words and for emoji |
| **"Finished-looking, not finished":** only the happy path designed; tidy sample data | 🟠 | Every list has empty/loading/error states (`QueryState`); test long Turkish names and many rows when real data arrives |
| Near-match values (a spacing or grey "close to" the system) | 🟠 | Only token values; no raw hex or px in components |
| Accessibility that looks right but fails (focus order, heading order) | 🟠 | `npm run check:browser`, also in CI, runs axe-core on every page and follows the keyboard focus on Team. Walk through a new page with the keyboard yourself |

## 10. Code-level tells

- Gradient utility classes, `backdrop-filter` in several places, `transition: all`, `animate-pulse` / `animate-bounce`.
- Hard-coded colours or font names in components instead of tokens.
- Default shadow and radius classes; 200-character class strings; leftover template comments.

**Our guard:** CSS Modules + tokens only. Every new file starts with a one-line explanation. `npm run check:dist`, a part of `npm run check` and of CI, fails when the finished pages contain gradients, blur, gradient text, `transition: all`, promo verbs or emoji. Hallmark `sloplint` (ROADMAP 4.3) does not run in CI: run it by hand before a release.

---

> The audits below are dated records, not the state of today. Parts they name were removed later: the flight path and the scroll experiments on 2026-12-18, the results table on 2026-12-24. The rules of today are §§ 1–10 and `DESIGN.md`. The last full audit is in [`docs/ai/audit-2026-12-29/`](../ai/audit-2026-12-29/README.md).

## Self-audit of the current site (2026-12-09)

| Found | Trait | Status |
|---|---|---|
| "● SİSTEM ÇEVRİMİÇİ" in the hero | Fake status dot: claims a live state that doesn't exist | ✅ Removed 2026-12-09. A real signal (e.g. the next competition date, H33) may take its place later |
| Department index numbered 01–05 | Numbers imply an order the departments don't have | ✅ Numbers removed 2026-12-10 |
| Labelled Slot boxes, "— TODO" values | Visible placeholders | ✅ Calmed 2026-12-10: flat tonal frames for media, muted lines for text, sentence case, no dashed borders, red tags or "TODO"; still must all be gone before launch (H19) |
| Mono for labels, specs and counters | Mono used for metadata only | ✅ Matches the rule |
| Catalog rows, ledger tables, department rows | Varied section structures | ✅ |
| No gradients, glass, shadows, emoji or stock imagery | — | ✅ |
| Flight path (the only motion, scroll-driven, reduced-motion safe) | — | ✅ |
| Pure `#FFFFFF` page ground | Weak signal | ✅ Changed 2026-12-09 to neutral `#F3F3F3` (a first warm `#F6F6F3` read as "oatmeal" pastiche); white kept for the hero band |
| Section headings styled as small mono labels | Possible eyebrow tell | ✅ They are the real `h2`, not an extra layer |
| Hero data bar (KURULUŞ / ÜYE / …) | Fake telemetry | ✅ Removed 2026-12-10. Real figures go into a sentence in the intro text instead |
| Same meta description on every page | Technical tell | ✅ Fixed 2026-12-09 |
| Display font Space Grotesk, mono JetBrains Mono | Common AI default fonts | ✅ Replaced 2026-12-10: Archivo (heavy, semi-condensed) + IBM Plex Mono; final choice still H29 |
| Sloplint (Hallmark) on `/`, `/team`, `/projects` | Static checks | ✅ 0 FAIL / 0 REFLEX / 0 WARN (2026-12-09; render tier not run, no puppeteer) |

The status tag was removed in the same change that added this file; see `ARCHITECTURE.md` § 14.

### Full-site audit (2026-12-10)

Every page was checked against §§ 1–10 and `HUMAN-DESIGN-PRINCIPLES.md`. These were fixed:

| Found | Tell | Fix |
|---|---|---|
| Hero data bar with "— TODO" values in uppercase mono | Fake telemetry, adds complexity to the first screen | Removed |
| "Katalog · 03 kayıt" next to the aircraft heading; "01 / 03" counters on each row | Mono metadata as decoration; fake catalog structure | Removed; the aircraft name leads each row |
| Small uppercase letter-spaced mono section labels ("BİZ KİMİZ", "EKİP", "DESTEKÇİLERİMİZ", "YÖNETİM") | Mono eyebrow / "tech costume" | Turned into real headings in the display face |
| Department numbers 01–05 on the Team page (index and sections) | Fake order | Removed |
| Footer column heads in uppercase mono | Same eyebrow pattern | Bold sentence-case headings |
| Space Grotesk + JetBrains Mono | AI-default font stack | Archivo + IBM Plex Mono |

Kept on purpose:
- **The flight path:** It is the single signature motion, it is scroll-driven (it never loops on its own), it respects reduced motion, and it is specific to an aircraft team.
- **Uppercase hero title:** One display moment.
- **Mono:** Remains only for spec values and the temporary placeholder boxes.


### Hallmark static scan (2026-12-10)

**Fixed:**
- **Skip link:** It was black text on black (1.00:1). Now black on signal red.
- **Mono labels:** Spec labels (`dt`), table headers and the "Firmaysan / Merak ediyorsan" labels were in mono. They are now in the body face. Mono stays only for figures (year column, spec values).
- **Pure white:** It is tinted (`--color-band-bg` #fcfcfc; dark band text #f5f5f5).

**Accepted, with the reason:**
- **"No Hallmark stamp":** This is Hallmark's own marker and does not apply to our site.
- **"No overflow-x: clip":** False positive. The rule is in `reset.css`; the scanner only reads the HTML.
- **Margin lists hidden at rest:** `SectionIndex` / `MarginLinks` are in the prerendered HTML, but CSS hides them until the script runs. They only repeat links and sections that are on the page anyway, so nothing is lost.
- **3 equal columns on Team:** These are placeholders. Revisit when the real member photos arrive (H10).

### Review loop (2026-12-10)

Before a visual change ships:
1. Take full-page screenshots at 1440 and 390 px (`npm run check:browser -- --shots` saves them in `.cache/shots/`).
2. Have a separate reviewer agent judge them as a designer: alignment, spacing, type sizes, phone overflow, template tells.
3. Fix the findings, then shoot again.

**Why:** A model that cannot see its page draws blind. One-line briefs fall back to the average.

### Full-site audit after the experiments (2026-12-10)

**Checks run:** sloplint on `dist`; a promo-word grep (clean); an inventory of signal-red uses; full-page screenshots of all 5 pages at 1440.

**Fixed:**
- Dead CSS: unused red `.num` and `.count small` in `Team.module.css`.
- "Kalkışa hazır." was a big red headline. It is now in the text colour; red stays on the ticks. One signal colour should mark actions and states, not decorate headings.
- The sticker animation spilled over the text above. It is now clipped to its own frame, like TeamAssembly.

**Resolved later the same day:** The checklist and the tagline caption were removed by the user's decision.
