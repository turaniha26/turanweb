# Design Findings

What visitors see and use: layout, phones and large screens, accessibility and type, found in the audit of 2026-12-29.

- This is a list of findings. The design system itself is [`docs/design/DESIGN.md`](../../design/DESIGN.md).
- The column **"What is wrong"** and the section "Checked and fine" describe commit `bb18ab4` (2026-12-29), the column **"Status"** the state of 2026-12-30. Paths start at the root of the repo; in "Where", paths and line numbers are those of that commit.
- **Tried** in "What is right" means: tested on a copy of the site, and it worked. Without this word the solution is advice.
- Listed in other files because they are about code or text: new pages open halfway down (CODE-12), wrong section marked (CODE-21), "Yükleniyor" flash (CODE-23), first real entries look broken (CODE-28, CODE-30), work notes that visitors can read (COPY-06, COPY-07), club name missing on most pages (COPY-17), photo shapes (DOC-98).
- What the status words mean: [README.md](README.md#status-words).

**What would help most** (design report): CODE-12 and DES-07, then DES-01, then Team on tablets and phones (DES-37, DES-04, DES-38), then the projects (DES-40, DES-41), then the unfinished look (COPY-06, CODE-28, CODE-30, DES-39). All of these are now `fixed`.

---

## 1. Pictures and layout

| ID | Where | What is wrong, and what people notice | What is right | Verified by | Status |
|---|---|---|---|---|---|
| DES-01 | `frontend/src/pages/Home.module.css:67-71`, `frontend/src/pages/Sponsors.module.css:5-12` | The Melidium Hotel logo is white and disappears on the light theme, which is the default (1.1:1). On the dark theme about half of the Metal İş logo and the black lettering of Unique Automatic Doors disappear | A logo file for each theme from the sponsors (H16). Until then the same light ground behind the logos in both themes (tried). Recolouring a logo needs the sponsor's agreement | Measured, screenshots | `fixed`. A plate per logo (`logoGround` in `content/sponsors`). Logo files for both themes still wait for the sponsors (H16) |
| DES-02 | `frontend/src/pages/Home.module.css:7` | The hero is 6 px too wide on each side when the scrollbar takes up space. At 1024 px and below its text is shifted by the same amount | Count the width without the scrollbar. Small: the design report would leave it until the hero is rebuilt | Measured at 320, 390, 768, 1024, 1440 and 1600 px | `fixed` |
| DES-03 | `frontend/src/components/SectionIndex.module.css:3-6`, `frontend/src/components/MarginLinks.module.css:3-6`, `frontend/src/styles/tokens.css:113` | On 1600 px screens the two lists in the margins of Home are cut off: the left text starts at −7 px ("Biz kimiz" loses its B), the right one ends 7 px outside. The text is complete from about 1630 px, the thin line beside it from about 1700 px | Two solutions, both tried: show the lists from `102rem` and never outside the screen (`max(0px, …)`), or widen the page only from `110rem` | Measured; complete at 1760 and 1920 px | `fixed`. The lists appear from `105rem` (1680 px) |
| DES-04 | `frontend/src/pages/Team.module.css:16-26,45,53` | On tablets (768–834 px) the Team strip breaks into two rows, 129 px high, and hides the upper half of the heading it jumps to | One row that scrolls sideways at every width (tried from 320 to 1920 px: always 54 px high) | Browser tests | `fixed` |
| DES-05 | `/projects/bartu/`, `/` | The Bartu photo is blurred. The file is 336×252 px and is stretched to 768×576 px, on Home to 505×379 px | A larger original | Measured | `needs the team`. A larger original of the photo (H48) |
| DES-06 | `frontend/src/pages/Projects.tsx:30` | Projects without a photo show an empty grey box that looks like a failed picture | A short text such as "Planlanan" instead of the box (tried) | Screenshot | `fixed` |
| DES-07 | `frontend/src/pages/Sponsors.tsx:49-50`, `frontend/src/pages/Home.tsx:27` | "Sponsor ol", the largest link on Home, leads to a page without address, link or form. After the logos, the next stop of the Tab key is the footer. Companies are the first audience in `PRODUCT.md` | A large link at the end of the page: Instagram until the club names an official contact (H31, a [decision for the club](README.md#decisions-for-the-club)) | Screenshot, code | `fixed`. Instagram until the club names an official contact (H31) |
| DES-08 | all pages | No share card: there are no `og:` tags, so a link sent in a chat app has no picture | `og:` tags and a picture of 1200×630 px | Build check; the previews themselves were not tested | `fixed`. The previews in chat apps were not tested |
| DES-09 | `frontend/public/` | `/favicon.ico` and `/apple-touch-icon.png` do not exist (404) | An `.ico` with 32 and 48 px, an Apple icon, and a PNG of 96 px for Google | Live site | `fixed`. `.ico` with 16, 32 and 48 px, SVG and an Apple icon. The PNG of 96 px was left out |
| DES-10 | `frontend/index.html:7` | The phone browser's own bar stays black above the light site | The page colour of each theme, changed by the theme button too | Read in the code | `fixed` |
| DES-11 | `frontend/src/pages/Home.tsx:104`, `frontend/src/pages/Home.module.css:49-50` | The facts under each aircraft leave half a row empty, and the flight controller is "—" for two of three | One fact per line; leave out what is unknown | Screenshot | `fixed` |
| DES-12 | `frontend/src/pages/Team.tsx:85,91,118,139-142` | "Yönetim" is as large as the page title (56 px at 1440 px) and reads like a second title. "Nasıl çalışıyoruz" has the wrong heading level, "Üye sayısı: —" is visible, and the table heads are not marked for screen readers | The size of the department names (36 px), a lower heading level, no number until there is one, `scope` on the table heads | Measured, code | `fixed` |
| DES-13 | `frontend/src/pages/NotFound.tsx:12-15` | An unknown address shows only a title and a link, then about 490 px of nothing | One sentence and links to the main pages | Screenshot | `fixed` |
| DES-14 | Home 7, Team 48, History 3, project pages 4–5 | Placeholder boxes are visible to every visitor | The real photos and texts | Counted in the build | `needs the team`. H10, H11, H13, H30, H48 |
| DES-15 | `frontend/src/pages/Home.module.css:60,62` | On phones the department names on Home stand 17 px further in than all other text, with a stray line on the left. The rule for phones comes before the general one and loses | Put the phone rule after the general one (tried) | Browser tests at 390 px | `fixed` |
| DES-16 | `frontend/src/pages/Home.tsx:135`, `frontend/src/pages/Home.module.css:69-70` | The sponsor logos on Home push the page down while they load: the section grows from 316 to 354 px | A fixed height for the row of logos (tried) | Measured | `fixed` |
| DES-17 | `frontend/src/pages/ProjectDetail.tsx:29,31`, `frontend/src/pages/Sponsors.module.css:14-16` | Lines are too long to read comfortably: 143 characters on project pages at 1440 px and 175 at 1920 px. On Sponsors about 100, centred, often ending in a single word | About 65 characters; in our font that is `44ch` to `52ch` | Measured | `fixed` |
| DES-18 | `frontend/src/pages/Sponsors.module.css:17` | The sentence about the school's approval is 14 px. The design system asks for at least 16 px | 16 px | Read in the code | `fixed` |
| DES-19 | `frontend/src/pages/Home.module.css:40,57,66` | The lines between sections are 1 px on Home and 2 px on Projects, Team and Sponsors | One thickness. `docs/design/AI-PATTERNS-TO-AVOID.md:46` asks for a thick line | Read in the code | `fixed` |
| DES-36 | `/projects/vtol/`, `/projects/quadcopter-aruco/` | The page of a planned project does not carry the label "Planlanan"; only the list does | The label on the page too | Read in the code | `fixed` |
| DES-37 | `frontend/src/pages/Team.module.css:28-35` | On tablets (768–959 px) every department opens with a photo box of 695×868 px that fills the screen, five times. The page is 11,126 px long at 768 px, but 3,874 px at 1024 px | Photo and description side by side below 960 px (tried from 320 to 820 px; the page is then 7,675 px long at 768 px) | Measured | `fixed` |
| DES-38 | `frontend/src/pages/Team.module.css:34,40`, `frontend/src/pages/Team.tsx:126` | From 960 to about 1100 px the photo of a department lead hangs up to 51 px below the last row of members, against the decision of 2026-12-19. It is also only 288×128 px there, so a portrait would lose the head | Stretch the member grid to the same height, photo at least `14rem` high (tried at 960, 1024, 1440 and 1920 px: exactly level). A department with four members or fewer cannot be level | Measured; level from 1100 px with 8 members | `fixed` |
| DES-39 | `frontend/src/pages/Home.module.css:15,19-22` | Not visible yet, but on the day the hero video arrives its text will stand directly on the picture (from 960 px). With two club photos in its place, more than half of the paragraph in the light theme and all of it in the dark theme had too little contrast | A solid band behind the text (tried in both themes) | Measured with two photos | `fixed`. The text stands in its own band below the video, never on it |
| DES-40 | `frontend/src/pages/Projects.tsx:28-38`, `frontend/src/pages/Projects.module.css:9`, `frontend/src/pages/Home.tsx:98-110` | A tap on a project photo does nothing, and the names do not look like links until a mouse is over them. On a phone nothing shows that a project has its own page | The whole row opens the project, and an arrow stands after the name (tried on Projects, not on Home) | Browser test | `fixed` |
| DES-41 | `frontend/src/pages/ProjectDetail.tsx:27-31`, `frontend/src/pages/ProjectDetail.module.css:2` | A project's own page says less than its row on Home: type, airframe and flight controller are missing. "Tüm projeler" sits 3 px above the title, and summary and text run together | The same facts as on Home, and more space between the parts (space tried, facts not) | Screenshot, code | `fixed` |
| DES-42 | `frontend/src/pages/Home.tsx:95-125` | "Ekip" on Home has no link to the Team page, and "Hava araçları" has none to the other three projects | Link each department to its section on Team; "Tüm projeler" at the end of the aircraft | Read in the code | `fixed` |
| DES-43 | `frontend/src/pages/Home.module.css:2,29,40,57,66,76`, `frontend/src/pages/Team.module.css:2-6`, `frontend/src/pages/Projects.module.css:2` | The space under the headings of Home changes (56, 32, 56 and 48 px), the last two links have no line above them, and the intro text looks different on Projects, Team, History and the project pages | One spacing and one intro style | Measured | `fixed` |
| DES-44 | `frontend/src/pages/Home.module.css:67-73`, `frontend/src/pages/Sponsors.module.css:9-12` | The same sponsors look different on Home and on Sponsors. At 390 px the first two names on Home are 13 px out of line | One shared component | Measured | `fixed` |
| DES-45 | `frontend/src/pages/Home.tsx:152,157` | No font of the site contains → and ↗. Every device draws them in its own way, thin beside very bold text. Some iPhones may show ↗ as an emoji (known behaviour, not verified here) | A small drawn arrow (SVG) | Screenshot | `fixed`. `frontend/src/components/ArrowText.tsx` draws every arrow |
| DES-46 | `frontend/src/pages/Home.tsx:53` | "Başa dön" (from 1600 px) stops 77 px below the top, and the header stays hidden | Link to `#top` | Browser test | `fixed` |
| DES-47 | `frontend/src/styles/tokens.css:80,87` | Dark theme: the box for the hero video has the same colour as the band behind it, so it cannot be seen | Another grey for the box | Code, both are `#161616` | `fixed` |
| DES-48 | `frontend/src/pages/Home.module.css:61` | At 768 px the five captain boxes are only 106 px wide. One department name breaks into two lines and pushes its photo down 20 px | Three columns from `48rem`, five from `60rem` | Measured | `fixed` |
| DES-49 | `frontend/src/pages/Team.module.css:26,45` | After a jump on Team a stray thin line shows 10 px under the strip | A stop position exactly as high as the strip | Browser test | `fixed` |
| DES-50 | `frontend/src/pages/Home.module.css:44` | Photos on Home have square corners, on other pages 2 px | `var(--radius)` everywhere | Read in the code | `fixed` |
| DES-51 | `frontend/src/styles/tokens.css` | Printed from the dark theme, the white logo disappears on the paper | Light colours and the dark logo for printing | Printed to a file | `fixed` |

---

## 2. Accessibility, keyboard and touch

| ID | Where | What is wrong, and what people notice | What is right | Verified by | Status |
|---|---|---|---|---|---|
| DES-20 | `frontend/src/pages/Home.tsx:62` | Screen readers and search engines read the main heading as "TuranİHA Kulübü": the space is missing | A space between the two parts | Browser scan | `fixed` |
| DES-21 | `frontend/src/pages/ProjectDetail.tsx:27` | The link "Tüm projeler" is only 20 px high, the other controls of the site have 44 px. WCAG 2.2 asks for 24 px, or for free space around the link | 44 px (tried) | Measured | `fixed` |
| DES-22 | `frontend/src/pages/NotFound.tsx:12-15` | The same for "Ana sayfaya dön" | 44 px | Measured | `fixed` |
| DES-23 | `frontend/src/components/ThemeToggle.module.css:6-10` | The theme button is 40 px high, other controls are 44 px. Its border is weaker than that of the language switch beside it | 44 px and the same border | Measured, code | `fixed` |
| DES-24 | `frontend/src/components/LangToggle.module.css:4-5` | The language switch is 40 px high. It uses the number font, which `docs/design/DESIGN.md:34` forbids for labels, in a weight that is not loaded, so the browser fakes it | 44 px and the text font in weight 600 (font tried) | Measured, code | `fixed` |
| DES-25 | `frontend/src/pages/Projects.module.css:11` | The label "Planlanan" uses the number font too | The text font | Read in the code | `fixed` |
| DES-26 | `frontend/src/pages/Team.module.css:61`, `frontend/src/pages/Sponsors.module.css:12` | The styles ask for weight 700, but only 400 and 600 are loaded: the browser fakes the bold | 600 | Read in the code | `fixed` |
| DES-27 | `frontend/src/app/Layout.tsx:33`, `frontend/src/components/LangToggle.tsx:26`, `frontend/src/pages/Home.tsx:53,135` | Screen readers hear "Primary" on Turkish pages, a language link without a language mark, the arrow in "Başa dön ↑", and each sponsor's name twice | A Turkish name for the menu, `lang` on the link, hidden arrows, an empty `alt` where the name is visible | Read in the code | `fixed` |
| DES-28 | `frontend/src/pages/Team.module.css:53` | On phones the Team strip cuts off the keyboard focus ring | Draw the ring inside the link (tried) | Browser test | `fixed` |
| DES-29 | `frontend/src/app/Layout.module.css:35-38` | The header menu cuts it off on every screen size: only the two sides of the ring are visible | `padding: 4px; margin: -4px` on the list (tried; nothing moves) | Browser tests | `fixed` |
| DES-30 | `frontend/src/pages/Sponsors.module.css` | A white scrollbar track runs under the logo strip in Firefox | A transparent track. The design report sees it as a product of the test browser | Screenshot | `fixed` |
| DES-31 | `frontend/src/pages/Sponsors.tsx:21` | The logo strip is a stop for the Tab key even when there is nothing to scroll | Only when the strip can scroll | Read in the code | `fixed` |
| DES-32 | `frontend/src/pages/ProjectDetail.tsx:30` | The project photo has no description and no reserved place, so the text jumps when it arrives | The description that Home already has, and a fixed shape | Read in the code | `fixed` |
| DES-33 | `frontend/public/images/projects/` | Every screen gets the photos in the same size (planned in `docs/system/ARCHITECTURE.md:572`) | Several sizes. Not urgent: the three files are 5–67 KB | Read in the code | `open`. Useful only when large originals are there ([MODEL-HANDOFF.md](../MODEL-HANDOFF.md) M7) |
| DES-34 | `/`, `/en/`, `/sponsors/`, `/en/sponsors/` | The automatic test could not decide one text contrast in 18 page views. Not a fault | A person has to look | Browser scan | `fixed`. 2026-12-30: nothing left undecided on 8 pages in both themes |
| DES-35 | whole site | There is no privacy note yet. It is needed before the launch | A short text from the club (H22) | Read | `needs the team`. H22 |
| DES-52 | `frontend/src/components/LangToggle.module.css:7-14` | In the high-contrast mode of Windows the language switch no longer shows which language is active | Underline the active one in that mode | Firefox with forced colours | `fixed` |

---

## 3. Decisions of the owner: do not undo

| Date | Decision |
|---|---|
| 2026-12-08 | Red `#FF0000`, black and white; red is the only signal colour |
| 2026-12-08 | No "join the team" action: the club selects its members |
| 2026-12-08 | The fonts are temporary until H29 |
| 2026-12-18 | No scroll animations. They are archived in `design/archive/experiments/` |
| 2026-12-19 | On Team, the photo of a department lead ends level with the last row of members |
| 2026-12-24 | Support goes to projects, not to competitions. No competition results on the site |
| 2026-12-28 | Header: menu in the middle, logo and switches about 62 px from the edges at 1440 px |
| 2026-12-28 | Home, "Biz kimiz": the photo is as large as the text |
| 2026-12-28 | The Team strip marks the current section. Only the strip lights up, not the section |
| 2026-12-29 | Sponsors: centred text, logos in one strip moved by hand, at most 5 visible, names under them, no automatic movement |

---

## 4. Judgement calls

Not faults. The owner may prefer the version of that day, so they are not counted as findings.

| ID | At commit `bb18ab4` | Option | Status |
|---|---|---|---|
| J1 | Section titles on Home are 36.6 px on phones, the hero title 45 px, so the hero hardly leads | 28 px for the section titles on phones | `open`. Choice of the club |
| J2 | "Biz kimiz" is 63 words at 25.6 px: 12 lines on a computer, 14 on a phone | Only the first sentence at that size. The photo would become smaller with the text | `open`. Choice of the club |
| J3 | In the last two rows of Home the action stands about 830 px away from its label at 1440 px | The action right after the label | `open`. Choice of the club |
| J4 | "Geçmiş" is in the main menu while its page is empty | Hide it until the first event exists | `open`. Choice of the club |
| J5 | Projects opens with Bartu, the smallest and softest photo; Home opens with Canan | Canan, Cenan, Bartu on both pages | `fixed`. Projects has the order Canan, Cenan, Bartu, because Home and Projects read the same list |

---

## 5. Checked and fine

- **Automatic accessibility test (axe-core):** 0 violations in 81 page views.
- **Layout:** no sideways scrolling, no cut-off text (except DES-03), no overflowing boxes, no broken pictures at 320, 390, 768, 1024, 1440 and 1600 px. The menu fits at 320, 360, 390 and 430 px.
- **Contrast:** all text colours of both themes were calculated. The lowest is 4.70:1; WCAG AA asks for 4.5:1.
- **Keyboard:** the focus rings on the logo, the switches, the project names, the last links of Home and the footer are complete.
- **Rules:** no gradients, no blur, no UI library.

**Not checked:** Safari, Chrome, real phones and tablets, a screen reader. English was looked at on Home and Team, not on every page and width. The design skills named in `CLAUDE.md` were not run; the review used the five design documents.

---

## 6. Found while fixing

- **Uneven photos.** On Home, long department names pushed the photo of their captain down. On Team, a name of two lines made its photo smaller than the others in the row. Fixed with one shared grid line per row. Verified by: screenshots.
- **Broken word.** At 390 px "Departman kaptanı" was broken in the middle of the word. Fixed. Verified by: screenshot.
