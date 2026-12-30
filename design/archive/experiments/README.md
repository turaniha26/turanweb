# Archived scroll experiments (not on the site)

Removed from the site on 2026-12-18 because the team's feedback was not positive. Kept here so they can be studied or brought back.

| File | Was on | What it did |
|---|---|---|
| `TeamAssembly.*` | Home, team section | Aircraft parts (one per department) fly together into one aircraft |
| `HangarDoor.*` | Team, group photo | Panelled hangar door opens while the page holds still |
| `BlueprintDraw.*` | Projects | Technical drawing with wingspan, length and tail-span dimensions |
| `Takeoff.*` | History | Aircraft takes off along a runway |
| `FlightPath.*` | Home, background | Faint dashed route down the page; a grey plane follows it on scroll (was in `components/`) |
| `useScrollProgress.ts` | used by `TeamAssembly`, `BlueprintDraw` and `Takeoff` | Writes scroll progress to the `--p` CSS variable |

To bring one back: move it (and `useScrollProgress.ts`, if it imports it) to `frontend/src/experiments/`, import it in the page and render it. They must stay SSR-safe (see `docs/system/CONVENTIONS.md`). Earlier removed: LiveryStickers (Sponsors), PreflightChecklist (Team).
