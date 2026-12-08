# Installed Skills & Plugins

Environment: Claude Code, Node v24, Linux. Last checked: 2026-12-05.

## Plugins

| Plugin | Version | Skill | Role in workflow |
|---|---|---|---|
| taste-skill | 2.5.1 | `taste-skill:design-taste-frontend` | Visual design, art direction, company/landing sites |
| superdesign | 0.6.0 | `superdesign:superdesign` | Design exploration, UI alternatives on Superdesign canvas |
| impeccable | 4.13.1 | `impeccable:impeccable` (+ reviewer/documenter agents) | Implementation review, polish, a11y, DESIGN.md |
| hallmark | 2.0.0 | `hallmark:hallmark` | Anti-AI-slop floor, audits (`/hallmark audit <path>`) |

## User-level skills (`~/.claude/skills`)

**Core:** `design-taste` — design planning, direction, typography/color.

**Genre packs** (pick one, stack on `design-taste`):
brutalist-industrial, cinematic-motion, corporate-trust, dark-tech, editorial-minimal,
japanese-minimal, neo-brutalism, playful-color, quiet-luxury, retro-print.

**Craft modules:**
- Design: taste-typography, taste-color, taste-motion, taste-gsap, taste-design-system, taste-brand-identity
- Page: taste-landing-page, taste-ux-copy
- Quality: taste-accessibility, taste-web-performance, taste-code-craft, taste-code-review, taste-design-review

## Workflow mapping (decided for this project — see `docs/system/ARCHITECTURE.md` § 11)

| Step | Skill | Notes |
|---|---|---|
| 1. Planning | `design-taste` + `brutalist-industrial` | The only genre pack for this site |
| 2. Exploration | — | Superdesign is **not used** (needs an external account) |
| 3. Visual design | `impeccable` (system, `docs/design/DESIGN.md`) · `hallmark` custom mode (hero only) | `taste-skill:design-taste-frontend` is not used for direction |
| 4. Implementation review | `impeccable` critique / audit / polish | |
| 5. Final QA | `hallmark` Floor + `sloplint`, `taste-accessibility`, `taste-web-performance` | |
| Craft (any step) | `taste-typography`, `taste-color`, `taste-motion`, `taste-ux-copy` | Detail only, never direction |

Rules:
- Activate only the skills relevant to the task. Never run two direction tools on the same thing.
- Hallmark runs its full build flow only when explicitly named.
- Not installed (from the planning handoff): Gesso anti-slop, Emil Kowalski motion skills. Hallmark `sloplint` and `taste-motion` cover those layers for now.
