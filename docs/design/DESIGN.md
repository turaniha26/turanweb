# Design System

The source of truth for every visual decision. If a decision is missing, add it here first and do not invent it in code. Tokens live in `frontend/src/styles/tokens.css`.

> Status: foundation only. Brand palette and logo are pending (`TODO(brand)`). Regenerate or refine with `/impeccable` (document) after the hero ships.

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

Palette (official red confirmed): **red `#FF0000`**, **black `#0A0A0A`**, **white**, neutral greys. Red is the only signal colour.
- Pure red is for marks, large type and fills. Small red text uses `--color-signal-text` (`#D00000` on light, `#FF4D4D` on dark) so it passes AA.
- Two themes: light (default) and dark. The hero band follows the theme: white on light, near-black on dark. The theme follows the system setting until the visitor uses the header toggle; the choice is stored in `localStorage` and applied before first paint (`index.html`).
- `Logo.tsx` swaps the wordmark file per theme.

## Type

> ⚠️ **Fonts are temporary (2026-12-08).** The team will choose final fonts later (task H29). Always use the `--font-display`, `--font-body` and `--font-mono` tokens, never a font name in a component, so the swap stays a two-file change.
| Role | Font | Use |
|---|---|---|
| Display | Archivo (variable), weight 800, width 82 % | Headings |
| Body | IBM Plex Sans 400/600 | Text, UI, labels |
| Figures | IBM Plex Mono 400 | Specs, dates and placeholder notes only. Never for labels, headings or prose |

Why Archivo (since 2026-12-10): Space Grotesk and JetBrains Mono are on AI-default font lists. Archivo, set semi-condensed and heavy, gives a grotesk with an engineering-sign feel that is rarely used as a default. Plex Mono belongs to the same family as the body face, so the pairing is one system instead of a stack of trendy picks. Still interim until H29.

Rules:
- Body text 16 px or larger; line length up to 65ch.
- Headings use one weight and one colour.
- No tracked capitals or small-caps labels. No italic word inside a roman heading.
- Turkish casing: use `toLocaleUpperCase('tr')` if ever needed (i → İ).

## Colour
| Role | Token | Note |
|---|---|---|
| Background / surface | `--color-bg`, `--color-surface` | Paper |
| Text / muted | `--color-text`, `--color-text-muted` | Ink |
| Lines | `--color-line` | Hairline grid |
| Signal | `--color-accent` | **TODO(brand):** the club's colour. The only accent |
| Focus | `--color-focus` | Must contrast with both bg and accent |

Light and dark are both defined. Contrast: WCAG 2.2 AA minimum.

## Space and layout
- 4 px base scale (`--space-*`). One container (`--container`, 72rem), capped and centred.
- Breakpoints to verify: 360 / 768 / 1280 / 1920.
- `--radius` is 4 px; one radius per nesting level.

## Anti-patterns

Every UI change follows `docs/design/HUMAN-DESIGN-PRINCIPLES.md` (evidence-graded) and is checked against `docs/design/AI-PATTERNS-TO-AVOID.md` (traits that make a site look AI-generated, with severities and a self-audit).

## Wide screens

From 100rem (1600 px) up, the content width grows from 76rem to 84rem, and the empty left margin holds a section index (`SectionIndex`): a plain list of the page's sections with the current one in bold. The right margin mirrors it with three actions (`MarginLinks`): follow on Instagram, become a sponsor, back to top. The right list fades out gradually as the "Sponsor ol / Instagram" rows at the bottom of the page approach, and it is gone once they are on screen, so the same links never show twice. Both are navigation, not decoration. They are hidden over the hero and below 100rem.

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

One signature motion: **flight path**. Below the hero, a faint dashed S-curve route runs down the page behind the content (`FlightPath.tsx`). A small, faint plane silhouette follows it as the visitor scrolls, nose along the route.
- Opacity is about 0.15: it should be felt, not noticed.
- Nothing moves without scrolling, and nothing loops.
- Under reduced motion the plane stays parked at the start.
- The earlier "scan-in" reveal was removed (2026-12-08). Add no other motion without a stated purpose.
