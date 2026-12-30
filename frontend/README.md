# Frontend

The website: Vite + React + TypeScript. Run the commands from the repo root: `npm run dev`, `npm run check` and, after a change to layout, navigation or behaviour, `npm run check:browser`. `npm run preview -w frontend` shows the finished build.

| Folder | What |
|---|---|
| `public/` | Files published as they are (logos, photos, hero video). Names: `docs/system/CONVENTIONS.md` § 5 |
| `src/main.tsx`, `src/entry-server.tsx` | Start of the site in the browser; start of the prerendering in the build (with the list of all pages) |
| `src/app/` | Shell: router, layout, providers, addresses (`links.ts`), message for a broken page |
| `src/pages/` | One file per route |
| `src/components/` | Small reusable parts |
| `src/lib/` | Data, translations (all texts: `i18n/locales/`), SEO, small helpers |
| `src/styles/` | Tokens, reset, global CSS |

Every source file starts with a one-line comment that explains it. Full map: `docs/system/REPO-MAP.md`. Yeni başlayanlar için: `docs/guide/DOSYA-REHBERI.md`.
