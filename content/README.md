# Content

Real club content only. Each folder has an `index.json` array that must match the Zod schema in `packages/shared` (`npm run validate:content`, also run in CI).

| Folder | Schema | Notes |
|---|---|---|
| `projects/` | `project` | One entry per aircraft/project. |
| `team/` | `teamMember` | No e-mail addresses or phone numbers: the repo is public. |
| `history/` | `historyEvent` | Add `source` for every fact. |
| `sponsors/` | `sponsor` | Added by the team when the time comes. Logos go in `frontend/public/images/sponsors/`. |

Rules: never invent numbers, results, quotes or people. Every image is the team's own or licensed.
