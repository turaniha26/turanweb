# What makes successful human-made design work

The counterpart to `AI-PATTERNS-TO-AVOID.md`: what research says makes a website's design good, and what sets distinctive sites apart. Researched 2026-12-09.

**Rule for this file:** Only findings whose source was **read and checked** are used as guidance. Each finding has an evidence grade. Popular claims that could not be verified, or that go beyond what a study measured, are listed in § 4 as **not used**.

| Grade | Meaning |
|---|---|
| **A** | Peer-reviewed study whose text (full or abstract) was read and checked |
| **B** | Practitioner research from an established UX research group, based on observed user studies; method partly described |
| **C** | Expert consensus or craft practice, no controlled study. Used only as craft guidance, never as "research shows" |

Inspiration sites are still not named (`DESIGN-REFERENCES.md`). The sources below are research papers and articles, not sites.

---

## 1. Verified findings

### 1.1 First impressions are fast, and visual appeal comes first (A)
**Lindgaard et al. 2006**, *Behaviour & Information Technology* 25(2). Full text read.
- **Method:** Three studies with university students: 22 in study 1, 31 in study 2, and 40 split 20/20 in study 3. Participants rated the **visual appeal** of homepages shown for 500 ms, and in study 3 also for 50 ms.
- **Finding:** Ratings were consistent between repeated viewings and between 50 ms and 500 ms. Visual appeal can be judged within about 50 ms. In study 2, appeal was closely linked to five of the seven design attributes tested.
- **Limits:**
  - Small student samples.
  - It measured **visual appeal only**, not trust, purchases or "the opinion of the whole site".
- **For us:** The top of the page (hero, header) has to look ordered and clean at a glance. This is what our full-bleed hero and quiet header are for.

### 1.2 Lower visual complexity wins; familiar structure helps (A)
**Tuch et al. 2012**, *International Journal of Human-Computer Studies* 70(11). Abstract read.
- **Method:**
  - Study 1: 119 real website screenshots, shown for 50, 500 or 1000 ms.
  - Study 2: shown for 17, 33 or 50 ms.
  - Each site was varied in visual complexity (low/medium/high) and prototypicality (how much it looks like a typical site of its kind).
- **Finding:**
  - Both factors affected appeal within 50 ms, and complexity was already visible at 17 ms.
  - The effect of prototypicality grew with longer viewing.
  - **Low-complexity, high-prototypicality** sites were rated most appealing.
- **For us:** This is a real tension with "be original". The evidence says: be distinctive in **surface** (type, colour, imagery, voice) but keep the **structure** familiar. Navigation at the top, logo top-left, recognisable page types. Originality must not make the site hard to read as "a team website".

### 1.3 Complexity matters more than colour, and preferences vary (A)
**Reinecke et al. 2013**, CHI 2013. Full text read.
- **Method:** An online study with 548 volunteers rating 450 websites, each shown for 500 ms. The paper built computational models of perceived complexity and colourfulness.
- **Findings:**
  - Complexity, colourfulness and demographics together explain about **48 %** of variation in first-impression appeal.
  - **High complexity causes the largest drop** in appeal. Low and medium complexity are liked about equally.
  - Colourfulness plays only a **minor** role.
  - **Age** interacts with complexity: participants over 45 liked low-complexity sites more. Highly educated participants were most put off by high colourfulness.
  - Award-winning sites were rated only 4.2–6.6 out of 9 on average, with wide disagreement. There is no universal "best" design.
- **Limits:**
  - It measured first impression only, not trust, usability or long-term opinion.
  - Few participants per country.
- **For us:** Our audiences include teachers, parents and sponsors, many of them over 45. **Fewer elements per screen** is the strongest lever. A restrained palette (red/black/white) is safe. "Copying award winners" is not a sound strategy.

### 1.4 Attractive interfaces are perceived as easier to use, up to a point (B)
**Aesthetic-usability effect** (practitioner article read). Its origin is Kurosu & Kashimura, CHI '95: 26 ATM layouts rated by 252 people.
- **Finding:** Perceived ease of use correlated more with aesthetics than actual ease of use did.
- **Limits:**
  - The article gives no correlation values.
  - Attractiveness forgives **minor** usability problems, not major ones.
- **For us:** Visual polish matters, but it must not hide broken basics: navigation, focus states, readable text.

### 1.5 People scan; structure decides what gets read (B)
**F-shaped reading pattern** (practitioner article read). Based on eye-tracking studies of 45+ and 47 people; the mobile examples are single participants.
- **Finding:** On unformatted "walls of text", users scan the top lines and then down the left edge. This happens when there are **no strong cues** guiding the eye.
- **Fix, per the source:**
  - The key point in the first two paragraphs.
  - Informative headings.
  - Bolded key words.
  - Lists.
  - Cut unnecessary text.
- **Limits:** The claim that the pattern is "bad for business" is asserted, not measured.
- **For us:** Short paragraphs. Headings that say something ("Hava araçları", not "Keşfedin"). Facts first, left-aligned.

### 1.6 Line length: about 55 characters is a reasonable default (A, mixed evidence)
**Dyson & Haselgrove** (summaries of peer-reviewed screen-reading studies).
- **Finding:** About 55 characters per line supported both normal and fast reading. Some studies found faster reading with longer lines but **worse comprehension** at 100 characters.
- **Limits:** The studies are older and conflicting, and critics note confounds.
- **For us:** Body text max width ≈ 60–70 characters. In IBM Plex Sans that is 44–52ch, because `1ch` is the width of "0", so use `--measure` (`50ch`). Treat it as a sensible default, not a law.

---

## 2. What sets distinctive human-made sites apart (C: craft consensus)

No controlled study backs these as a set. They are consistent across professional design practice, and they fit the verified findings in § 1.

1. **One clear idea per screen.** The page has an obvious first, second and third thing to look at; scale contrast does the ranking. This fits 1.2 and 1.3.
2. **Real material.** The organisation's own photos, video and numbers. Nothing generic can be swapped in. This is the main difference from AI output, which has no real material to show.
3. **A system with deliberate exceptions.** A consistent grid, type scale and spacing, broken on purpose once or twice per page (a full-bleed image, an oversized number). Without the exceptions the page reads as a template; without the system it reads as chaos.
4. **Content decides the layout.** A results list becomes a table, a timeline becomes a dated column, a team becomes a grouped roster. Layout is never picked first and filled afterwards.
5. **A voice.** Short, specific sentences that only this organisation could write.
6. **Restraint in effects.** One signature motion or detail. Everything else stays quiet.
7. **Details that survive real use.** Long names, empty states, keyboard focus, dark mode and slow networks all work. This is "finished", not just "finished-looking".

## 3. What this means for the Turan site

| Principle | Evidence | What we do / will do |
|---|---|---|
| Fewer elements per screen | A (1.2, 1.3) | Hero: one video, one title, two short sentences. No extra badges, no data bar |
| Familiar structure, distinctive surface | A (1.2) | Standard nav and page types; identity through red, type, and our own photos and flight video |
| Colour is secondary | A (1.3) | Keep the red/black/white palette; red only as a signal |
| Audience includes older adults | A (1.3) | Clear contrast, calm pages, no dense grids |
| Text is scanned | B (1.5) | Short paragraphs, informative headings, facts first |
| Line length | A, mixed (1.6) | About 65 characters per line on every page (`--measure`) |
| Polish without hiding problems | B (1.4) | Accessibility gates (4.2) count as much as looks |
| Real material | C | Content tasks H10, H11, H13 and H48 are the biggest design lever left |

## 4. Claims checked and **not used**

| Claim (often repeated) | Why it is not used |
|---|---|
| "Users form an opinion of your whole website in 50 ms" | The study measured **visual appeal** only, in small student samples (1.1). Saying "whole opinion" or "trust" overstates it |
| "75 % of credibility judgments are based on design" | The figure is widely repeated, but no original source could be verified |
| Specific credibility studies (Fogg et al. 2003; Robins & Holmes 2008) | The originals could not be accessed (blocked or captcha), so they were not read. Not used until read |
| Exact effect-size thresholds for website aesthetics (arXiv 2305.08945) | The file could not be retrieved; unverified |
| Vendor and agency blog statistics (conversion lifts, "X % of users…") | Commercial sources, no methods given |
| "Copy the award-winning sites" | Contradicted by data: award sites received mixed ratings (1.3) |

## Sources (checked)
- Lindgaard, Fernandes, Dudek & Brown (2006). *Attention web designers: You have 50 milliseconds to make a good first impression!* Behaviour & Information Technology 25(2), 115–126.
- Tuch, Presslaber, Stöcklin, Opwis & Bargas-Avila (2012). *The role of visual complexity and prototypicality regarding first impression of websites.* IJHCS 70(11), 794–811. (Abstract.)
- Reinecke, Yeh, Miratrix, Mardiko, Zhao, Liu & Gajos (2013). *Predicting users' first impressions of website aesthetics with a quantification of perceived visual complexity and colorfulness.* CHI 2013.
- Kurosu & Kashimura (1995), CHI '95 Companion, via a UX research group's article on the aesthetic-usability effect (2024).
- A UX research group's article on the F-shaped reading pattern (2017, reviewed 2026).
- Dyson & Haselgrove, line-length studies (via summaries; mixed evidence).
