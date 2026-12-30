# Content

Real club content only. Each folder has an `index.json` array that must match the Zod schema in `packages/shared` (`npm run validate:content`, also run in CI). Examples and a list of all fields (Turkish): [`README.md`](../README.md) § "İçerik nasıl yazılır?".

| Folder | Schema | Notes |
|---|---|---|
| `projects/` | `project` | One entry per aircraft/project. `specs`: only confirmed values. `coverImage` needs `coverAltTr` and `coverAltEn`. `featured: true` shows the project on Home too (needs a photo). |
| `team/` | `teamMember` | No e-mail addresses or phone numbers: the repo is public. `department`: `mechanical` · `electronics` · `software` · `design` · `pr`. `lead: true` for department leads (also on Home). Without `department`: shown under "Yönetim" (advisor, team captain, coordinators). Alumni: `active: false` + `graduationYear`. |
| `history/` | `historyEvent` | Add `source` for every fact. `date` is a day, a month (`2024-05`) or only a year (`2021`). `imageUrl` needs `imageAltTr` and `imageAltEn`. |
| `sponsors/` | `sponsor` | Real sponsors only, each with written permission for the logo (H16). `logoGround`: `dark` for a white logo, otherwise `light`. `tier`: `platinum` · `gold` · `silver` · `supporter`. Logos go in `frontend/public/images/sponsors/`. |

Stored but not shown on the site: project `tags`; `bioTr`, `bioEn` and `links` of a team member; sponsor `tier`; a history `source` that is not a web address.

Rules: never invent numbers, results, quotes or people. Every image is the team's own or licensed.
