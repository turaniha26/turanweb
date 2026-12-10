# Conventions: names and file layout

One format for every file in the repo, so anyone can guess where something is and what it is called. When something does not fit, add a rule here first and only then create the file.

---

## 1. Top-level layout

```
turanweb/
├── README.md            start here (GitHub shows it); beginners: docs/guide/
├── CLAUDE.md            rules for Claude (must stay at the root)
├── docs/                all documentation, grouped by purpose
├── content/             real site content (JSON)
├── frontend/            the website
├── packages/shared/     data contract (Zod schemas)
├── scripts/             build and check scripts
├── backend/             phase 2 API
├── .github/workflows/   CI and deploy
└── config files         package.json, .nvmrc, lighthouserc.json, .gitignore
```

Rule: a new top-level folder needs a reason recorded in `docs/system/ARCHITECTURE.md` § 14.

## 2. Documentation (`docs/`)

| Folder | Holds | Question it answers |
|---|---|---|
| `docs/project/` | Plans, tasks, people | What happens next, and who does it? |
| `docs/system/` | Architecture, repo map, conventions | How is it built, and where is everything? |
| `docs/design/` | Product, design system, references | How does it look, and for whom? |
| `docs/ai/` | Skills and AI tooling | Which tools does Claude use? |
| `docs/archive/` | Historical documents, read-only | What was decided before? |
| `docs/guide/` | Plain-language guides for apprentices and non-technical members, **in Turkish** | Where do I start, and what is this file? |

- `docs/README.md` is the index. Every new document gets a line there.
- File names are `UPPER-KEBAB-CASE.md` (`HUMAN-TASKS.md`), so they are easy to tell apart from code.
- Fixed names that tools look for stay exactly as they are: `README.md`, `CLAUDE.md`, `DESIGN.md`, `PRODUCT.md`.
- Each document starts with a `# Title` and one sentence that says what it is for.
- The root `README.md` is the front door for non-technical members: **Turkish first**, emoji markers, a 🧭 "what do you want to do?" table with one-click GitHub upload/edit links to the work branch, a coloured folder map (🟢🟡🔴 = touch level), and a collapsed English section for developers. Keep these links working when folders move.
- Paths that a reader should open are written as clickable links (`[name](path)`), not only as code.
- Write in English, except `docs/guide/` and the root `README.md`, which are in Turkish for beginners. Explanations to the team in chat are in Turkish.
- File names stay ASCII even for Turkish documents: `BASLANGIC-REHBERI.md`, not `BAŞLANGIÇ-REHBERİ.md`.
- Main folders (`content/`, `frontend/`, `packages/shared/`, `scripts/`, `design/`, `backend/`) each have a short `README.md`. Never put a README in `frontend/public/`, because everything there is published.
- **Task guides:** a human task that needs step-by-step help gets its own guide in `docs/guide/`, named `GOREV-<ID>-<SHORT-NAME>.md` (example `GOREV-H0-ALAN-ADI-DOGRULAMA.md`). Its header table lists the task ID, owner, time and status.
- **When the task is done:** move the guide to `docs/archive/` with `git mv`. Add an "🗄️ Arşiv (date)" note at the top, and update every link to it (README, `docs/README.md`, `HUMAN-TASKS.md`, `DOSYA-REHBERI.md`, `REPO-MAP.md`).
- `docs/guide/` therefore holds only living guides: the beginner guide, the file guide, the test report and open-task guides.
- Move superseded documents to `docs/archive/`. Do not delete them.

## 3. Code (`frontend/`, `packages/`, `scripts/`, `backend/`)

| Kind | Format | Example |
|---|---|---|
| Folders | `kebab-case` | `project-grid/`, `lib/data/` |
| React component file | `PascalCase.tsx`, one component per file, named export (pages: default export for lazy routes) | `Container.tsx`, `pages/Team.tsx` |
| Component styles | Same name + `.module.css`, next to the component | `Container.module.css` |
| Hooks | `useCamelCase.ts` for one hook; `hooks.ts` for a set of related hooks | `useDocumentMeta.ts`, `lib/data/hooks.ts` |
| Other TS modules | `camelCase.ts` or a short noun | `paths.ts`, `static.ts`, `types.ts` |
| Scripts | `verb-noun.ts`, `kebab-case` | `validate-content.ts`, `check-budgets.ts` |
| Shared schemas | Plural domain file, `camelCase` schema, `PascalCase` type | `projects.ts` → `project`, `Project` |
| CSS custom properties | `--group-name[-variant]` | `--color-text-muted`, `--space-4` |
| CSS Module classes | `camelCase` | `.footerRow` |
| Env variables | `VITE_UPPER_SNAKE` (frontend), `UPPER_SNAKE` (scripts/backend) | `VITE_DATA_MODE`, `SITE_URL` |
| Translation keys | `camelCase`, nested by area | `nav.projects`, `pages.team.title` |

Every source file (`.ts`, `.tsx`, `.css`) starts with a one-line comment in plain English: what the file does, and when you would edit it. JSON cannot hold comments; `docs/guide/DOSYA-REHBERI.md` explains those.

Where code goes:
- `frontend/src/app/`: app shell (router, layout, providers, paths).
- `frontend/src/pages/`: one file per route, thin. They compose features.
- `frontend/src/features/<feature-name>/`: a section with its own logic (hero, project grid), with its files together.
- `frontend/src/components/`: small reusable UI with no data fetching.
- `frontend/src/experiments/`: removable trial animations. Each one is wired with one line plus an import (or one wrapper) in a page, marked `EXPERIMENT`. They must be SSR-safe: no `window` or `document` during render, only in effects.
- `frontend/src/lib/<area>/`: non-visual code (data, i18n, seo).
- `frontend/src/styles/`: global CSS only (`tokens.css`, `reset.css`, `global.css`).
- **Prerender rule:** Every component renders the same HTML on the server and in the browser. Read browser-only state (theme, scroll, media queries, storage) in `useEffect`, never in the initial state or the render body.

## 4. Content (`content/`)

- One folder per collection, one `index.json` array inside: `content/<collection>/index.json`.
- `slug` / `id`: lowercase `kebab-case`, ASCII only, no Turkish characters, unique, never changed after publishing (it is in the URL).
  - Project: aircraft or project name → `turan-1`, `otonom-kilitlenme`
  - Team member: name + surname → `ayse-yilmaz`
  - History: `YYYY-short-description` → `2026-team-founded`
  - Sponsor: company name → `acme-savunma`
- Localized fields end in `Tr` / `En`: `titleTr`, `titleEn`.
- Dates: `YYYY-MM-DD`.

## 5. Media (`frontend/public/`)

File name = the `slug` / `id` of the content it belongs to, plus a suffix when there is more than one.

| What | Path and name | Example |
|---|---|---|
| Project cover | `images/projects/<slug>.avif` | `images/projects/turan-1.avif` |
| More project photos | `images/projects/<slug>-<nn>.avif` | `images/projects/turan-1-02.avif` |
| Team photo | `images/team/<slug>.avif` | `images/team/ayse-yilmaz.avif` |
| History photo | `images/history/<id>.avif` | `images/history/2026-team-founded.avif` |
| Sponsor logo | `images/sponsors/<id>.svg` | `sponsors/acme-savunma.svg` |
| Hero | `media/hero/hero.webm`, `hero.mp4`, `hero-poster.avif` | (fixed names) |
| Brand | `brand/logo.svg`, `logo-mono.svg`, `favicon.svg` | (fixed names) |
| Social cards | `og/<page>.png` | `og/home.png` |

**A folder in `public/` must never have the same name as a page route** (`projects`, `team`, `history`, `sponsors`, `en`): GitHub Pages would redirect `/sponsors` to the folder and break the page. That is why every image lives under `images/`.

Rules: lowercase, `kebab-case`, ASCII, no spaces, no dates in the name unless it is part of the id. Prefer `.avif`/`.webp` for photos and `.svg` for logos. Size limits are in `README.md`.

## 6. Design sources (`design/`)

- `design/<area>/<name>.<ext>`: `design/brand/logo.ai`, `design/hero/storyboard.pdf`.
- Exports for the site go to `frontend/public/`, named per § 5. Sources never ship.

## 7. Git

| Item | Format | Example |
|---|---|---|
| Work branch | `main` (since 2026-12-10). Every push deploys the preview, so `npm run check` must pass first | |
| Commit message | Imperative English, ≤ 72 characters, capitalized, no period | `Add team page layout` |
| Larger change | Title line + blank line + body (why) | |

## 8. Checklist for a new file

1. Does it fit a folder in § 1–6? If not, add a rule here first.
2. Name it in the format above.
3. Start it with a one-line explanation (code) or a title + one sentence (docs).
4. Add it to `docs/system/REPO-MAP.md` and `docs/guide/DOSYA-REHBERI.md` (and to `docs/README.md` if it is a document).
5. Log infrastructure changes in `docs/system/ARCHITECTURE.md` § 14.
