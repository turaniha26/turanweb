# Rules for AI Coding Agents

For every AI tool that works in this repo (Codex, Cursor, Copilot, Gemini CLI, Jules and others). Claude Code reads [`CLAUDE.md`](CLAUDE.md) instead: the same rules plus its own tool workflow. If the two ever differ, `CLAUDE.md` wins; tell the team.

**Project:** the website of Turan Havacılık ve Bilişim Kulübü (Turan İHA), the UAV club of Hacı Şöhret Demiröz Science High School. React, TypeScript and Vite, prerendered, Turkish at `/` and English at `/en/`. Every push to `main` is checked and then published at <https://preview.turanteam.tr>.

**Read first:** [`docs/ai/MODEL-HANDOFF.md`](docs/ai/MODEL-HANDOFF.md) (state, traps, decisions, open tasks). Then only what your task needs: the binding decisions are in [`docs/system/ARCHITECTURE.md`](docs/system/ARCHITECTURE.md), the design in [`docs/design/DESIGN.md`](docs/design/DESIGN.md), every file in [`docs/system/REPO-MAP.md`](docs/system/REPO-MAP.md). Index: [`docs/README.md`](docs/README.md).

## Commands (Node 24, in the root folder)

| Command | What it does |
|---|---|
| `npm ci` | Installs everything |
| `npm run dev` | Local site at <http://localhost:5173> |
| `npm run check` | Lint, types, content, media sizes, build, finished pages. Under 20 seconds. **Before every commit** |
| `npm run check:browser` | 43 visitor tests in the installed Chrome or Firefox, about 1 minute. After every change to layout, navigation or behaviour (build first) |

## Never

1. Never invent members, awards, results, numbers, dates or quotes. Missing content gets a `TODO(content): …` in the code and, on the page, a `<Slot>` or a short "yakında" sentence.
2. Never put secrets, e-mail addresses, phone numbers or other personal data in the repo. It is public, and the members are minors: names and photos only with written consent (H22).
3. Never commit or quote the club bylaws (a PDF that stays on the team's computers), `docs/guide/roller/` or `INSPIRATION.md`.
4. Never name or link the sites that inspired the design.
5. Never add member panel, login or Planka code in phase 1 (`VITE_ENABLE_PANEL=false`).
6. Never undo a decision of the team: the list is in [`MODEL-HANDOFF.md` § 4](docs/ai/MODEL-HANDOFF.md#4-decisions-do-not-undo).
7. Never add gradients, blur, decorative elements, scroll animations, a UI library, or a dependency without a strong reason. Red `#FF0000` is the only signal colour.
8. Never write raw colours, fonts or sizes in a component: they come from `frontend/src/styles/tokens.css`.

## Always

1. Explain to the team in Turkish, in simple words, one step at a time: what, why, which file, how to test. Code, file names, commit messages and the technical documents are in English.
2. Write every visitor text in both languages: `frontend/src/lib/i18n/locales/{tr,en}/<page>.json`, or the `…Tr` / `…En` fields in `content/`.
3. Reuse what exists (components, tokens, hooks) and keep changes small.
4. Follow [`docs/system/CONVENTIONS.md`](docs/system/CONVENTIONS.md) for names and places. Every code file starts with one line that says what it is for.
5. Make every page work from 320 to 2560 px, in both themes, with the keyboard only, and at WCAG 2.2 AA. Look at it yourself: `npm run check:browser -- --shots` saves pictures in `.cache/shots/`.
6. Compare drawings or animations of real things (aircraft, doors) with real references first.
7. Keep the documents in step with the change: ARCHITECTURE § 14 (log), REPO-MAP, `docs/README.md`, DOSYA-REHBERI, ROADMAP, HUMAN-TASKS.
8. Commit and push only when you are asked to. Other people push to `main` too: `git pull --ff-only` first. Commit titles: imperative English, at most 72 characters.
