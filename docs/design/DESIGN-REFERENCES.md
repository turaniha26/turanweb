# Design References

Key traits extracted from inspiration sites. Source names, addresses and product names are intentionally omitted and must never be added to this repo or the site.

Use these as patterns to adapt, not to copy. Every number, achievement, sponsor and photo on our site must come from the club's real material.

## 1. Student UAV team sites

### Structure
- One long scrolling home with anchored sections, or a small multi-page site (home, team, aircraft, achievements, sponsors, contact).
- A typical order: hero → about / mission → aircraft → achievements → sponsors → team → join / contact.
- Separate detail page for each aircraft.

### Hero
- Full-bleed in-flight photo or looping video, a short confident headline and one or two actions (view aircraft, join the team).
- A badge for the strongest verified result, such as a finalist or champion title, can sit in the hero.
- A strip of three or four real stats: founding year, members, aircraft built, flight hours.

### Aircraft
- Cards with spec chips (wingspan, endurance, range, weight, flight controller, vision stack).
- Each card is tagged with competition and year. Numbered counters ("01 / 08") give a catalog feel.
- A short spec table and build timeline on the detail page.
- Optional: an interactive 3D model viewer with labeled components.

### Achievements
- A dated list or cards per competition and year, with placement.
- Link each result to the official results list as proof.

### Team
- Split by discipline: mechanical, avionics and electronics, software and autonomy.
- Leads shown with photos and roles.

### Sponsors
- A logo strip or wall, often as a marquee. Give the marquee a pause control.
- A "become a sponsor" action, optionally with sponsorship packages.

### Calls to action
- Separate audience-specific actions: students (join), sponsors (support), visitors (follow).
- A join form or application link. Instagram and LinkedIn links in the footer.
- TR/EN language toggle.

### Content
- An engineering blog with category tags, author bylines and dates.
- Short public explainers ("what is a UAV competition?").
- An outreach or community section.
- Framing competitions as learning (an R&D approach section).

## 2. Distinctive interaction ideas

- **Boot-log loading screen:** a terminal-style intro that prints system steps (starting motors, calibrating sensors, loading the autonomous routine, syncing team data) and ends with a "team ready" line. Keep it short (under ~1.5 s), skippable, shown once per session, and disabled under reduced motion.
- **Mission-control tone:** technical chips (vision model, flight controller, onboard computer) and a monospace accent for telemetry only.
- **Scroll-driven mission walkthrough:** scrolling advances a flight (takeoff → transition → survey → detection → return) with HUD readouts (altitude, speed, heading, battery, targets found).
- **Live vision panel:** an image-processing demo with FPS, detection and latency readouts.
- **Progress meter:** the current aircraft's integration progress shown as a percentage.
- **Countdown:** time left to the next competition.
- **Honest provenance labels:** "built by us" vs "off the shelf, integrated by us" on images and parts.

## 3. Defense and aerospace industry sites

- Restrained, serious tone. Large photo or video hero and a short tagline.
- Product tile grid with key specs, quantified proof points and a timeline of milestones.
- Dated news, social feed, careers / join call to action.
- Mega-menus, multiple languages, KVKK and cookie notices, a full legal footer.
- Blur-up image placeholders while photos load.

## 4. What to borrow

> Later decisions win over this list: no "join" action (H15), no scroll-driven animation (2026-12-18), no badge or statistics until there are real results (2026-12-24), no sponsor strip that moves by itself (2026-12-29). The one signature moment is the hero video (`docs/design/DESIGN.md` § Direction).

1. A hero built from a real flight photo or video, a short headline, one verified badge, three or four real stats and two actions.
2. Aircraft cards with spec chips and competition/year tags, plus detail pages.
3. Dated, verifiable achievements.
4. Separate actions for students, sponsors and visitors.
5. A short, skippable boot-log intro in a mission-control voice, used once.
6. A discipline-based team section.
7. A sponsor marquee with a pause control and a sponsorship call to action.
8. Optional extras, added only if real content exists: competition countdown, blog, outreach, scroll mission walkthrough.

## 5. What to avoid

- Long loaders that block content.
- Invented stats, sponsors or testimonials.
- Duplicated logo strips, generic card grids inside cards, decorative gradients.
- Motion everywhere: use one signature moment (on our site the hero video), and keep the rest still.
