# Design System

The source of truth for every visual decision. If a decision is missing, add it here first and do not invent it in code. Tokens live in `frontend/src/styles/tokens.css`.

> Status (2026-12-30): palette, logo, both themes, type, spacing, page parts and motion are decided and built. Open: final fonts (H29), hero video (H13), sponsor logos for light and dark ground (H16). Refine with `/impeccable` (document) after the hero video is in.

## Direction
- **Genre:** `brutalist-industrial`, toned for a school team. An engineering-blueprint feel: a visible grid, strong type-scale contrast, paper/ink surfaces, **one** signal colour, hard edges, zero decoration.
- **Signature moment:** the hero video (made by the team). An optional, short boot-log intro (see `docs/design/DESIGN-REFERENCES.md`) only if it stays under ~1.5 s, is skippable, runs once per session and is off under reduced motion. Only one signature moment on the site.
- **Hero art direction:** Hallmark in custom mode, against this file.

## Brand assets and colour (2026-12-08)

| File | Use |
|---|---|
| `frontend/public/brand/turan-dark.svg` | Black wordmark, for the light theme |
| `frontend/public/brand/turan-light.svg` | White wordmark, for the dark theme |
| `frontend/public/turanicon.svg` | The "A" + drone mark (white + red, needs a dark ground) |
| `frontend/public/turkishflag.svg` | Crescent and star |
| `frontend/public/favicon.svg` | `turanicon` on a black rounded square: readable on any tab |
| `frontend/public/favicon.ico`, `frontend/public/apple-touch-icon.png` | The same mark for older browsers and for the home screen of a phone |
| `frontend/public/og/home.jpg` | Share picture (1200×630) for every page: logo, club, school and a photo of one of our aircraft |

Palette (official red confirmed): **red `#FF0000`**, **black `#0A0A0A`**, **white**, neutral greys. Red is the only signal colour.
- Pure red is for marks, large type and fills. Small red text uses `--color-signal-text` (`#D00000` on light, `#FF4D4D` on dark) so it passes AA.
- Two themes: light (default) and dark. The hero band follows the theme: near-white (`#FCFCFC`) on light, near-black (`#161616`) on dark. The theme follows the system setting until the visitor uses the header toggle; the choice is stored in `localStorage` and applied before first paint (`index.html`). Printing always uses the light colours.
- `Logo.tsx` swaps the wordmark file per theme.

## Type

> ⚠️ **Fonts are temporary (2026-12-08).** The team will choose final fonts later (task H29). Always use the `--font-display`, `--font-body` and `--font-mono` tokens, never a font name in a component, so the swap stays a two-file change.

| Role | Font | Use |
|---|---|---|
| Display | Archivo (variable), weight 800, width 82 % | Headings and the large action rows |
| Body | IBM Plex Sans 400/600 | Text, UI, labels. No other weight is loaded; the browser would fake it |
| Figures | IBM Plex Mono 400 | Numbers and dates only: the dates on History, the year column of the alumni table. Never for labels, headings or prose |

Why Archivo (since 2026-12-10): Space Grotesk and JetBrains Mono are on AI-default font lists. Archivo, set semi-condensed and heavy, gives a grotesk with an engineering-sign feel that is rarely used as a default. Plex Mono belongs to the same family as the body face, so the pairing is one system instead of a stack of trendy picks. Still interim until H29.

Rules:
- Body text 16 px or larger, about 65 characters per line: `max-width: var(--measure)`. That is `50ch`, because `1ch` is the width of "0"; `65ch` would be about 88 characters in IBM Plex Sans.
- Labels, captions, names under photos and the footer may be 14 px (`--text-sm`). Nothing is smaller.
- Page intro: the paragraph right after the `h1` looks the same on every page (`h1 + p` in `global.css`: `--text-lg`, `--measure`). Only the hero on Home has its own style.
- Headings use one weight and one colour.
- No tracked capitals or small-caps labels. No italic word inside a roman heading.
- Turkish casing: use `toLocaleUpperCase('tr')` if ever needed (i → İ).

## Colour
| Role | Token | Note |
|---|---|---|
| Background / surface | `--color-bg`, `--color-surface` | Paper. The surface is for photo frames and for the current entry of a strip |
| Text / muted | `--color-text`, `--color-text-muted` | Ink |
| Lines | `--color-line`, `--color-line-strong` | Hairline between rows; strong line between sections (§ Space and layout) |
| Signal | `--color-signal`, `--color-signal-text`, `--color-signal-contrast` | The club's red, the only accent: the current or active control, hover, the skip link, and the one action link of a page (Sponsors, "page not found"). Small red text uses `--color-signal-text`; text on red uses `--color-signal-contrast` (black) |
| Hero band | `--color-band-bg`, `--color-band-text`, `--color-band-line` | Hero only; follows the theme |
| Focus | `--color-focus` | Must contrast with the page ground. The ring stands 2 px outside the control, so it never touches red. A box that scrolls would cut the ring off: leave room for it (header menu) or draw it inside the link (department strip) |

Light and dark are both defined. Contrast: WCAG 2.2 AA minimum (`npm run check:browser` tests every page in both themes).

## Space and layout
- 4 px base scale (`--space-*`). One container (`--container`: 76rem, 84rem from 100rem up), capped and centred. Only the header and the hero span the full width.
- Widths to verify: 320 / 390 / 768 / 1024 / 1440 / 1920, and 2560 for Home and Team. `npm run check:browser` tests them. Other documents refer to this list.
- `--radius` is 2 px; an element inside a rounded one uses 1 px (language switch).
- Lines: 2 px `--color-line-strong` where a section, a list or a strip begins; 1 px `--color-line` between rows and columns, between the blocks of Team, and at the header and footer.
- Buttons, menu links and action links are at least 44 px high (`2.75rem`), links in the footer and in the side lists at least 28 px (`1.75rem`).

## Page parts

| Part | Rule |
|---|---|
| Header | Full width, not the container: about 62 px from the edges at 1440 px. Logo left, menu centred on the page, language and theme switch right. Below 60rem the menu is a line of its own that scrolls sideways and never wraps. The current page has a 3 px red underline |
| Hero (Home) | The video on top, the title and two short sentences on a plain band under it. Text never stands on the video: moving pictures are light in one place and dark in another, so no text colour would stay readable. The frame is 16:9 on phones and lower on computers (about 2.6:1 at 1440×900), which cuts off the top and bottom of the picture. The video (H13) must be silent and looped, show its poster first, have a visible pause button and not start under reduced motion |
| "Biz kimiz" (Home) | From 60rem up, text and photo stand side by side, equally wide and equally high. The photo takes its shape from the text |
| Arrows | Always the `ArrowText` component: right = another page, left = back, up = top of this page, out = another website. The arrows are drawn, because our fonts have no arrow signs and every device would show its own. Never type → or ↗ |
| Aircraft and projects | One ruled row each: photo (4:3), name, summary, facts. The whole row opens the project; on hover the name gets a red underline |
| Departments (Home) | One ruled column per department with its captain (4:5): 3 columns from 48rem, 5 from 60rem, one row each on phones. Names share one line, photos the next |
| People (Team) | Leadership 4:5, members square. A crop keeps the upper part of the photo, where the face is. From 60rem up, the captain's photo ends level with the last row of members (needs 5 or more members), so its shape differs from department to department |
| Department strip (Team) | One row that stays at the top of the screen and scrolls sideways where it does not fit. Only the strip marks the current section, not the section itself: bold text, surface colour and a 4 px red line |
| Sponsors | The only page with centred text. All logos in one strip that is moved by hand, at most 5 visible (2.3 on phones: the cut-off logo shows that there are more). It never moves by itself, and sponsor levels are not shown |
| Logo plates | Every sponsor logo stands on the ground it was drawn for, in both themes: a white plate, or a black one for a white logo (`logoGround` in the content). All plates are equally high, the name stands under the logo |
| Missing content | A quiet frame in the surface colour with words for visitors ("Fotoğraf yakında"). No dashed borders, file names, formats or work notes |

## Anti-patterns

Every UI change follows `docs/design/HUMAN-DESIGN-PRINCIPLES.md` (evidence-graded) and is checked against `docs/design/AI-PATTERNS-TO-AVOID.md` (traits that make a site look AI-generated, with severities and a self-audit).

## Wide screens

From 100rem (1600 px) up, the content width grows from 76rem to 84rem. From 105rem (1680 px) up, the empty left margin of Home holds a section index (`SectionIndex`): a plain list of the page's sections with the current one in bold. The right margin mirrors it with three actions (`MarginLinks`): follow on Instagram, become a sponsor, back to top. The right list fades out gradually as the "Sponsor ol / Instagram" rows at the bottom of the page approach, and it is gone once they are on screen, so the same links never show twice. Both are navigation, not decoration. They are hidden over the hero and below 105rem.

## Real-world reference rule (animations and drawings)

Every animation or drawing of a real object (aircraft, door, mechanism) is checked against real references before it ships: photos, manufacturer pages, how-it-works explainers. When no source is available, use known engineering conventions and say so.

Aircraft checklist (with the nose pointing right):
- **Wings (top view):** Default planform for our small UAVs is a straight-tapered wing. The trailing edge is straight, at right angles to the fuselage; the leading edge sweeps back toward a narrower tip. The tip never sits ahead of the root's leading edge. Source: Wikipedia "Wing configuration", trapezoidal wing with straight leading and trailing edges. The straight-trailing-edge variant is a common convention, not sourced to a specific type.
- **Tail fin (side view):** The leading edge sweeps back, so the top of the fin is further aft than its base. The trailing edge is near vertical.
- **Stabilisers (top view):** Swept back like the wings.
- **Markings and stickers:** They stay fully inside the outline they sit on. Check the coordinates against the shape's edges.
- **Moving parts:** Move as they do in reality. A sectional door's panels rise together and tip back into the ceiling at the top. Gear retracts after lift-off.

**Why:** Wrong wing direction, a reversed tail and logos spilling off the fuselage were each caught by the user (2026-12-10). For an aviation club these are credibility errors, not style.

## Motion

No background motion. The flight-path plane (a faint dashed route with a plane following it on scroll) was removed on 2026-12-18 with the scroll experiments; it is archived in `design/archive/experiments/`.
- Allowed: state changes of controls (language and theme switch, side lists, department strip), 120–200 ms with `--ease-out`. All of them stop under reduced motion.
- The earlier "scan-in" reveal was removed (2026-12-08). Add no other motion without a stated purpose.
