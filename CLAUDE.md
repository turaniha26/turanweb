# Claude rules for turanweb

Rules Claude follows in this repo: project context, design philosophy, tool usage and workflow. People new to the repo should read `docs/guide/BASLANGIC-REHBERI.md` instead.

## Project
- Repo: turanweb (website). Work branch: `main` (since 2026-12-10; every push deploys the preview). `özgürünkurabiyedeposu` is the old work branch, kept but no longer used.
- Client: Turan Havacılık ve Bilişim Kulübü (Turan Aviation and Informatics Club, a UAV club) of Hacı Şöhret Demiröz Science High School. Not "KİTT-TURAN" (a different school's team). Domain: turanteam.tr.
- Content source: the club's Instagram account (turan.havacilik). Never invent members, awards, numbers or quotes.
- Site languages: Turkish (default) + English.
- **System architecture: `docs/system/ARCHITECTURE.md` is binding** (17 decisions, monorepo layout, data adapter, phases, gates). Full planning context: `docs/archive/HANDOFF.md`.
- Current state (2026-12-30): phase 1 is live at `https://preview.turanteam.tr`: 22 prerendered pages with real projects, sponsors and texts. Still missing: people, history, hero video and photos (H10, H11, H13, H48). Phase 2 (VPS) is on hold. State, traps, decisions not to undo and open tasks: `docs/ai/MODEL-HANDOFF.md`. Log: `docs/system/ARCHITECTURE.md` § 14.
- Animations or drawings of real objects (aircraft, doors) are checked against real references first: `docs/design/DESIGN.md` § "Real-world reference rule".
- Naming and file layout: follow `docs/system/CONVENTIONS.md` (every new code file starts with a one-line plain explanation); docs index in `docs/README.md`.
- Node 24 (nvm default). Where content and media files go: `README.md` § "Ne yapmak istiyorsun?" (upload links) and § "İçerik nasıl yazılır?" (fields, size limits).
- Commands (repo root): `npm run dev`; `npm run check` (lint, types, content, media sizes, build, finished pages), run it before every commit; `npm run check:browser` (43 visitor tests in the installed browser), run it after changes to layout, navigation or behaviour.
- Design source of truth: `docs/design/DESIGN.md` and `docs/design/PRODUCT.md`. All colours/fonts via tokens in `frontend/src/styles/tokens.css`.
- **Record every infrastructure change in `docs/system/ARCHITECTURE.md` § 14 (implementation log)**, and keep `docs/system/REPO-MAP.md` (file map), `docs/README.md` (docs index), `docs/guide/DOSYA-REHBERI.md` (plain Turkish file guide), `docs/project/ROADMAP.md` (plan) and `docs/project/HUMAN-TASKS.md` (human-only tasks) in step.
- Secrets (Planka token, DB, session keys) never go in the repo; the repo is public.
- Phase 1 = public site only. Panel/auth/Planka code must not enter the build while `VITE_ENABLE_PANEL=false`.
- Missing content → `TODO(content): …`. Every page needs 3 verifiable facts. Explain in Turkish; code, file names and commits in English. One step at a time: what, why, which file, how to test.
- Design references: see `docs/design/DESIGN-REFERENCES.md`. Never name, link or cite the source sites anywhere in the repo or the site; use only their extracted traits.
- Installed skills/plugins and which workflow step uses each: see `docs/ai/SKILLS.md`. Keep it updated when plugins change.

## Design Philosophy
- Prioritize professional, original and high-quality UI/UX.
- Avoid generic AI-generated website patterns.
- Do not use unnecessary gradients, cards or decorative elements.
- Every design decision must have a clear purpose.
- Prioritize visual hierarchy, typography, spacing and consistency.

## Skill Usage

### Taste Skill
Use for:
- Art direction
- Website visual identity
- Landing page design
- Design references

### Superdesign
Use for:
- Design exploration
- UI alternatives
- Design system development
- Design drafts

### Impeccable
Use for:
- UI improvements
- UX critique
- Responsive design
- Accessibility
- Performance and final polish

### Hallmark
Use for:
- Anti-AI-slop checks
- Design audits
- Responsive visual checks
- Redesign reviews

### Design Taste
Use for:
- Selecting a design genre
- Typography and color systems
- Motion design
- Accessibility and code quality

## Development Rules
1. Inspect the existing project before changing code.
2. Respect the existing technology stack.
3. Reuse existing components when appropriate.
4. Keep the design system consistent.
5. Make all pages responsive.
6. Ensure accessibility and keyboard navigation.
7. Avoid unnecessary dependencies.
8. Verify the implementation in a browser.
9. Never remove existing functionality just to improve appearance.
10. Run a final design and code review before completion.

# AI Design Workflow

Use the five design skills according to this workflow.

## 1. Design Planning — Design Taste
- Analyze the project.
- Choose an appropriate design direction.
- Define typography, colors and visual identity.
- Select a consistent design style.

## 2. Design Exploration — Superdesign
Use when:
- Multiple UI alternatives are needed.
- A new page needs visual exploration.
- Different design directions need comparison.

Do not use it for every minor UI change.

## 3. Visual Design — Taste Skill
- Establish art direction.
- Create professional landing pages.
- Improve visual hierarchy.
- Apply consistent spacing, typography and colors.

## 4. Implementation Review — Impeccable
- Review layouts.
- Improve typography.
- Fix spacing problems.
- Improve responsive behavior.
- Perform UX critiques and accessibility checks.

## 5. Final Quality Assurance — Hallmark
- Detect generic AI design patterns.
- Audit the final UI.
- Check responsive behavior.
- Identify accessibility problems.

## Conflict Resolution
- Hallmark's Floor rules are non-negotiable on every UI output.
- If skills disagree, priority: user's words > `docs/design/DESIGN.md` > Hallmark Floor > `brutalist-industrial` genre pack > other skills.
- One genre pack for this site: `brutalist-industrial`. Superdesign is not used in this project.
- Tool roles per layer: `docs/system/ARCHITECTURE.md` § 11.

## Workflow Rules
- Do not activate all skills for every task; select only relevant skills.
- Avoid conflicting design instructions.
- Preserve existing functionality.
- Respect the existing technology stack.
- Do not unnecessarily rewrite existing components.
- Never introduce unnecessary dependencies.
- Verify the final implementation.
- Explain which skills were used and why.
