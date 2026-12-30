# Scripts

Small check and build programs, run with Node 24 directly. Each file starts with a comment that says what it does.

| Script | Command | What it does |
|---|---|---|
| `validate-content.ts` | `npm run validate:content` | Checks `content/*/index.json`: valid JSON, the shared schemas, misspelled fields, double ids, missing files and translations |
| `check-budgets.ts` | `npm run check:budgets` | Fails if a photo, a logo, the share picture or the hero video is too large |
| `prerender.ts` | last part of `npm run build` | Writes ready-made HTML for every public page and `404.html`, so text shows before JS |
| `generate-sitemap.ts` | last part of `npm run build`, after `prerender.ts` | Writes `sitemap.xml` and `robots.txt` for these pages |
| `check-dist.ts` | `npm run check:dist` (after a build) | Checks the finished site: addresses, links, images, titles, share tags, design bans, sizes, no panel code |
| `check-browser.ts` | `npm run check:browser` (after a build) | Opens the finished site in the installed Chrome or Firefox and tests it like a visitor: axe-core, layout, menu, language, theme, keyboard |

`npm run check` runs all of them except `check-browser.ts`; GitHub runs that one too. `npm run check:browser -- --shots` saves screenshots in `.cache/shots/`, `-- theme team` runs only the tests with these words, and the variable `BROWSER_PATH` chooses another browser. `tsconfig.json` is for the type check.

Yeni başlayanlar için: `docs/guide/DOSYA-REHBERI.md`.
