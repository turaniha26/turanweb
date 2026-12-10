# Scripts

Small check and build programs, run with Node 24 directly. Each file starts with a comment that says what it does.

| Script | Command | What it does |
|---|---|---|
| `validate-content.ts` | `npm run validate:content` | Checks `content/*/index.json` against the shared schemas |
| `check-budgets.ts` | `npm run check:budgets` | Fails if the hero media is over 2 MB |
| `generate-sitemap.ts` | runs after `npm run build` | Writes `sitemap.xml` and `robots.txt` |
| `prerender.ts` | runs after `npm run build` (before the sitemap) | Writes ready-made HTML for every public page so text shows before JS |

Yeni başlayanlar için: `docs/guide/DOSYA-REHBERI.md`.
