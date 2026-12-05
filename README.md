# turanweb

Website of the Turan İHA (UAV) Club, Hacı Şöhret Demiröz Science High School. Domain: `turanteam.tr`, preview at `preview.turanteam.tr`.

## Start

```bash
nvm use            # Node 24 (22.18+ works)
npm install
npm run dev        # http://localhost:5173
npm run check      # lint + typecheck + content validation + build
```

## Layout

| Path | What |
|---|---|
| `frontend/` | Vite + React + TypeScript site |
| `packages/shared/` | Zod schemas: the data contract |
| `content/` | Real content (JSON), validated in CI |
| `backend/` | Phase 2 API (Express + Prisma) |
| `docs/` | Architecture, product, design system, planning handoff |

## Docs
- `docs/ARCHITECTURE.md`: system, decisions, plan, implementation log
- `docs/DESIGN.md` · `docs/PRODUCT.md`: design source of truth
- `CLAUDE.md` · `SKILLS.md`: rules and tools for AI-assisted work
- `DESIGN-REFERENCES.md`: extracted design traits
