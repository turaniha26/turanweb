# Documentation index

Pick your role, click the first document in its row, then follow the links. Not technical? Go back to the [main page](../README.md): its 🧭 table does most jobs in one click.

| I am… | Read first | Then |
|---|---|---|
| New, or not technical (çırak) | [`guide/BASLANGIC-REHBERI.md`](guide/BASLANGIC-REHBERI.md) (Türkçe) | [`guide/DOSYA-REHBERI.md`](guide/DOSYA-REHBERI.md) |
| New to the project | [`../README.md`](../README.md) | [`project/ROADMAP.md`](project/ROADMAP.md) |
| Entering content or photos (R1, R2; R4 gathers the material) | [`../README.md`](../README.md) § "Ne yapmak istiyorsun?" and § "İçerik nasıl yazılır?" | [`system/CONVENTIONS.md`](system/CONVENTIONS.md) § 4–5 (names) |
| Working on design (R3) | [`design/DESIGN.md`](design/DESIGN.md) | [`design/PRODUCT.md`](design/PRODUCT.md), [`design/DESIGN-REFERENCES.md`](design/DESIGN-REFERENCES.md) |
| Writing code (R2) | [`system/ARCHITECTURE.md`](system/ARCHITECTURE.md) | [`system/REPO-MAP.md`](system/REPO-MAP.md), [`system/CONVENTIONS.md`](system/CONVENTIONS.md) |
| Infrastructure, DNS, deploy (R1) | [`project/HUMAN-TASKS.md`](project/HUMAN-TASKS.md) | [`system/ARCHITECTURE.md`](system/ARCHITECTURE.md) § 8–9 |
| How the site did in the tests (Türkçe; look at the date of the report) | [`guide/TEST-RAPORU.md`](guide/TEST-RAPORU.md) | [`project/HUMAN-TASKS.md`](project/HUMAN-TASKS.md) |
| Checking what is left to do | [`project/HUMAN-TASKS.md`](project/HUMAN-TASKS.md) | [`project/ROADMAP.md`](project/ROADMAP.md) |
| Which photos and videos are needed (Türkçe) | [`project/GEREKEN-GORSELLER.md`](project/GEREKEN-GORSELLER.md) | [`system/CONVENTIONS.md`](system/CONVENTIONS.md) § 5 |
| Which texts are needed (Türkçe) | [`project/GEREKEN-METINLER.md`](project/GEREKEN-METINLER.md) | [`project/HUMAN-TASKS.md`](project/HUMAN-TASKS.md) H12 |
| Working with Claude | [`../CLAUDE.md`](../CLAUDE.md) | [`ai/SKILLS.md`](ai/SKILLS.md) |
| Another AI model, or taking over the project | [`../AGENTS.md`](../AGENTS.md) | [`ai/MODEL-HANDOFF.md`](ai/MODEL-HANDOFF.md), then [`ai/audit-2026-12-29/README.md`](ai/audit-2026-12-29/README.md) |

## All documents

| Folder | Document | What it is for |
|---|---|---|
| `project/` | [`ROADMAP.md`](project/ROADMAP.md) | The plan: phase 1, the member panel (phase 2) and the member apps (phase 3). Each step, where it plugs in, when it is done, and the order of priority |
| | [`RESEARCH-SCHOOL-AND-TEAM.md`](project/RESEARCH-SCHOOL-AND-TEAM.md) | Verified public facts about the school and team; name clash with another "Turan" team |
| | [`HUMAN-TASKS.md`](project/HUMAN-TASKS.md) | Tasks only people can do (accounts, DNS, content, approvals) |
| | [`GEREKEN-GORSELLER.md`](project/GEREKEN-GORSELLER.md) | Türkçe liste: siteye gereken fotoğraflar, videolar ve logolar |
| | [`GEREKEN-METINLER.md`](project/GEREKEN-METINLER.md) | Türkçe liste: siteye gereken metinler (TR + EN) |
| `system/` | [`ARCHITECTURE.md`](system/ARCHITECTURE.md) | Binding technical decisions and the implementation log (§ 14) |
| | [`REPO-MAP.md`](system/REPO-MAP.md) | Every file: what it is and what it affects |
| | [`CONVENTIONS.md`](system/CONVENTIONS.md) | How files and folders are named and where they go |
| `design/` | [`PRODUCT.md`](design/PRODUCT.md) | Who the site is for, its purpose and its tone |
| | [`DESIGN.md`](design/DESIGN.md) | Design system: type, colour, spacing, motion, bans |
| | [`HUMAN-DESIGN-PRINCIPLES.md`](design/HUMAN-DESIGN-PRINCIPLES.md) | What research says makes design work (graded evidence), and claims not used |
| | [`AI-PATTERNS-TO-AVOID.md`](design/AI-PATTERNS-TO-AVOID.md) | Traits that make a site look AI-generated, what we do instead, self-audit |
| | [`DESIGN-REFERENCES.md`](design/DESIGN-REFERENCES.md) | Inspiration traits (no names or addresses) |
| `ai/` | [`SKILLS.md`](ai/SKILLS.md) | Installed AI skills and when each one is used |
| | [`MODEL-HANDOFF.md`](ai/MODEL-HANDOFF.md) | For the next AI model or developer: the state of the site, how it works, traps, decisions, open tasks |
| | [`audit-2026-12-29/`](ai/audit-2026-12-29/README.md) | The full check of 2026-12-29, one file per subject: [`CODE.md`](ai/audit-2026-12-29/CODE.md), [`DESIGN.md`](ai/audit-2026-12-29/DESIGN.md), [`COPY.md`](ai/audit-2026-12-29/COPY.md), [`DOCS.md`](ai/audit-2026-12-29/DOCS.md), [`INFRASTRUCTURE.md`](ai/audit-2026-12-29/INFRASTRUCTURE.md), [`SOURCES.md`](ai/audit-2026-12-29/SOURCES.md) |
| `guide/` | *(rule)* | Open-task guides `GOREV-<ID>-….md` live here and move to `archive/` when the task is done |
| | [`GOREV-H23-FAZ2-ALTYAPI.md`](guide/GOREV-H23-FAZ2-ALTYAPI.md) | Phase 2 server needs and decisions K1–K10 (Turkish) |
| | [`BASLANGIC-REHBERI.md`](guide/BASLANGIC-REHBERI.md) | Türkçe başlangıç rehberi: kavramlar, kurulum, içerik ekleme, sorun çözme |
| | [`TEST-RAPORU.md`](guide/TEST-RAPORU.md) | Türkçe test raporu: neler çalışıyor, Lighthouse puanları, hedefler, bekleyenler |
| | [`DOSYA-REHBERI.md`](guide/DOSYA-REHBERI.md) | Türkçe dosya rehberi: her dosya ne, kim dokunur, dokunursam ne olur |
| `archive/` | [`HANDOFF.md`](archive/HANDOFF.md) | Original planning conversation (historical) |
| | [`GOREV-H0-ALAN-ADI-DOGRULAMA.md`](archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md) | Finished task guide (H0): GitHub domain verification via TXT |
| | [`DNS-VE-YAYIN-REHBERI.md`](archive/DNS-VE-YAYIN-REHBERI.md) | Finished task guide (H1–H5): GitHub Pages + Cloudflare setup; its error table is still useful |
