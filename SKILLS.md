# Installed Skills & Plugins

Environment: Claude Code, Node v22, Linux. Last checked: 2026-12-05.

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

## Workflow mapping

| Step | Skill |
|---|---|
| 1. Planning | `design-taste` + one genre pack |
| 2. Exploration (only when alternatives needed) | `superdesign` |
| 3. Visual design | `taste-skill:design-taste-frontend` |
| 4. Implementation review | `impeccable` |
| 5. Final QA | `hallmark` (`audit`) + `taste-accessibility` |

Rule: activate only the skills relevant to the task. Hallmark runs its full build flow only when explicitly named.
