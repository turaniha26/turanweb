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
| Display | Space Grotesk 500/700 | Headings |
| Body | IBM Plex Sans 400/600 | Text, UI, labels |
| Figures | JetBrains Mono 400 | Specs, telemetry, dates in tables. Never for labels or prose |

Why Space Grotesk, knowing it is a common pick: its technical, slightly mechanical forms suit an aircraft team, and it pairs with Plex's engineering heritage. It is kept deliberately and stays under review. Turkish glyph test: `Iğdır Şişli Öğün İstanbul ıığşçöü`.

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

## Motion
- Only `transform` and `opacity`; never `transition: all`.
- Durations: `--duration-fast` 120 ms and `--duration-base` 200 ms; easing `--ease-out`.
- Everything has a `prefers-reduced-motion` fallback. Content is visible without JavaScript-driven animation.

## Content rules
- At least **3 verifiable facts** per page (date, measurement, result, flight time), each with a source.
- Images are the team's own or licensed. No stock photos.
- No number without a source. Missing content is marked `TODO(content): …`.

## Banned
- Purple or indigo gradients, gradient text, glassmorphism.
- Cards inside cards, rounded-plus-shadow everywhere, a centred hero with three icon cards.
- Decorative 01/02/03 numbering, eyebrow labels, middle-dot meta strings, decorative status dots.
- Emoji as icons, invented stats, testimonials or logo walls.
- Empty phrases ("innovative solutions beyond limits").

## Motion

One signature motion, "scan-in": scroll-driven left-to-right `clip-path` reveal plus a one-time red scan line on thick rules. No fade-ups, no bouncing, no looping. Disabled under reduced motion. New motion must reuse this idea or have a stated purpose.
