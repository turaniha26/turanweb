# turanweb

Website of the Turan İHA (UAV) Club, Hacı Şöhret Demiröz Science High School. Domain: `turanteam.tr`, preview at `preview.turanteam.tr`.

> **Yeni misin ya da yazılım bilmiyor musun?** `docs/guide/BASLANGIC-REHBERI.md` ile başla. Her dosyanın basit açıklaması: `docs/guide/DOSYA-REHBERI.md`.

## Start

```bash
nvm use            # Node 24 (required)
npm install
npm run dev        # http://localhost:5173
npm run check      # lint + typecheck + content + media budget + build
```

## Layout

| Path | What |
|---|---|
| `frontend/` | Vite + React + TypeScript site |
| `packages/shared/` | Zod schemas: the data contract |
| `content/` | Real content (JSON), validated in CI |
| `backend/` | Phase 2 API (Express + Prisma) |
| `docs/` | All documentation; index in `docs/README.md` |

## Where to put your files

Everything you add must be real: the club's own photos, results and texts. Never invent numbers, people or quotes. The repo is **public**, so no e-mail addresses, phone numbers, passwords or tokens anywhere.

| What | Where | Format and limits |
|---|---|---|
| Projects / aircraft | `content/projects/index.json` | One object per project (schema below) |
| Team members | `content/team/index.json` | Name, role TR/EN, optional bio and LinkedIn/GitHub. **No e-mail or phone** |
| History (milestones, results) | `content/history/index.json` | Date `YYYY-MM-DD`, title TR/EN, `source` for every fact |
| Sponsors | `content/sponsors/index.json` | Name, logo path, link, tier: `platinum` `gold` `silver` `supporter` |
| Project photos | `frontend/public/images/projects/` | `.avif` or `.webp`, max 2000 px wide, < 400 kB |
| Team photos | `frontend/public/images/team/` | Square, 800×800, `.avif` or `.webp`, < 150 kB, with the person's consent |
| History photos | `frontend/public/images/history/` | Same as project photos |
| Sponsor logos | `frontend/public/sponsors/` | `.svg` preferred (or transparent `.png`), file name = sponsor id |
| Hero video | `frontend/public/media/hero/` | `hero.webm` (VP9) + `hero.mp4` (H.264) + `hero-poster.avif`, **< 2 MB in total**, silent loop |
| Logo and brand files for the site | `frontend/public/brand/` | `logo.svg`, `logo-mono.svg`, `favicon.svg` |
| Brand colours | Send to the design role (R3) → `docs/design/DESIGN.md` + `frontend/src/styles/tokens.css` | Hex or OKLCH values |
| Illustrator / source files | `design/` | `.ai`, `.svg` sources. Not published on the site |
| Long flight videos | **YouTube**, not the repo | Put the link in the project's `links.youtube` |

File names follow `docs/system/CONVENTIONS.md` § 5 (for example `images/projects/<slug>.avif`). Image paths in JSON start at `public/`: a file at `frontend/public/images/team/ali.avif` is written as `/images/team/ali.avif`.

### Example entries

```json
// content/projects/index.json
[
  {
    "slug": "turan-1",
    "titleTr": "TURAN-1", "titleEn": "TURAN-1",
    "summaryTr": "Kısa açıklama.", "summaryEn": "Short description.",
    "year": 2026,
    "status": "prototype",
    "tags": ["sabit kanat"],
    "links": { "youtube": "https://youtu.be/..." },
    "coverImage": "/images/projects/turan-1.avif",
    "sort": 1
  }
]
```

```json
// content/history/index.json
[
  {
    "id": "2026-team-founded",
    "date": "2026-09-15",
    "titleTr": "Takım kuruldu", "titleEn": "Team founded",
    "source": "Instagram post, 15 Sep 2026",
    "sort": 1
  }
]
```

`status` is one of `concept`, `prototype`, `flight-tested`. After editing, run `npm run validate:content`. It tells you exactly which field is wrong. CI runs the same check on every push.

### How to submit
1. Work on the `özgürünkurabiyedeposu` branch (never `main`).
2. Add the files above, run `npm run check`.
3. Commit and push. If you don't use git, send the files to the infrastructure role (R1).

## Docs

All documentation is in `docs/`. **Start at `docs/README.md`**, which points each role to the right file.

| Folder | For |
|---|---|
| `docs/project/` | Roadmap and human tasks |
| `docs/system/` | Architecture, repo map, naming conventions |
| `docs/design/` | Product, design system, design references |
| `docs/ai/` | AI skills and tools |
| `docs/guide/` | Türkçe rehberler: başlangıç ve dosya rehberi |
| `docs/archive/` | Historical planning |
