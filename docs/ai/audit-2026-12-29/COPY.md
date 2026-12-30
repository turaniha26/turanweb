# Text Findings

Every Turkish and English text that a visitor can read, checked on 2026-12-29 for language, consistency and claims without a source.

- **Verified by:** reading each text next to its source (content files, research note, club bylaws, recorded decisions) and on a built copy of the site. Turkish spelling was checked by eye, not with a dictionary program.
- The column **"What is wrong"** and the section "Checked and fine" describe commit `bb18ab4` (2026-12-29), the column **"Status"** the state of 2026-12-30. Line numbers are those of that commit.
- **Where:** page files are in `frontend/src/pages/`, `common.json` is in `frontend/src/lib/i18n/locales/tr/` and `en/`, `projects` and `sponsors` mean the `index.json` in that folder of `content/`. Since the corrections every page has its own text file beside `common.json` (CODE-26).
- "What is right" is the advice of the text report.
- "§" with a number means the club bylaws. That document is not in the repo; ask R1.
- What the status words mean: [README.md](README.md#status-words).

---

## 1. Claims and work notes

| ID | Where | What is wrong | What is right | Status |
|---|---|---|---|---|
| COPY-01 | `common.json:25` | The Projects description promises competitions and specifications and says that the club designed everything. There are no competitions on the page, Bartu has a ready-made airframe, and two projects are only planned | Name what is there: three aircraft, CNC, two planned projects | `fixed` |
| COPY-02 | `Sponsors.tsx:46` | "dönem sonunda" / "each term" does not match the club's own rules (§ 4.10, Ek A). It also sounds as if sponsors receive the report | Use the period given there. Who receives the report (§ 4.7.5.1, § 10.1) is a [decision for the club](README.md#decisions-for-the-club) | `fixed`. Who receives the report is still a decision for the club |
| COPY-03 | `Sponsors.tsx:45,47` | "doğrudan", "Nakdi" and "we accept" say more than the sources do (§ 10.1, § 10.2), and "Nakdi" is hard to understand for students | Everyday words; the club decides how to write about money | `fixed` |
| COPY-04 | `useDocumentMeta.ts:8,37`, `prerender.ts:50`, `index.html:13` | The title of the home page is the single word "TURAN" | The full club name (`ARCHITECTURE.md:537`) | `fixed` |
| COPY-05 | same places, `common.json:25-40` | The other titles end in "TURAN", and their descriptions leave out the school. Another school has a team with nearly the same name | Full club name in every title, school name in every description (`ARCHITECTURE.md:537,554`) | `fixed` |
| COPY-06 | `Home.tsx:58`, `History.tsx:35` | Visitors read work notes: "WebM + MP4 + kapak · ≤ 2 MB" on the first screen, and a file path on History | Remove | `fixed` |
| COPY-07 | `components/Slot.tsx:6`, `components/PagePlan.tsx:12`, `Team.tsx:87,88,120` | "Görsel gelecek", "Sayfa planı · içerik bekleniyor" and "fotoğraf + ad" speak to the team, not to visitors | "Fotoğraf yakında", "Yakında" | `fixed` |
| COPY-08 | `Team.tsx:81,126` | Eight numbered boxes in each department look like real members, evenly shared out. "Tüm 40 kişi" is more exact than the source, which says about 40 | One sentence until the list exists | `fixed`. Empty frames without numbers, and one sentence |
| COPY-09 | `ProjectDetail.tsx:33-39` | The CNC page promises a wingspan and a test flight, because every project shows the plan of an aircraft | A neutral line for projects that do not fly | `fixed` |
| COPY-10 | `sponsors:17` | The site writes "Melidium Hotel", the company's logo says "Hotel Melidium" | Ask the sponsor | `needs the team` |
| COPY-11 | `Team.tsx:52` | The English text says that Mechanical "builds the 3D models". That is the work of Design on the same page | Mechanical makes the parts from Design's 3D models | `fixed` |
| COPY-12 | `Home.tsx:17,18` | Two photo descriptions do not match the photos: Cenan has red and green propellers, not only green; on Canan the nose and tail are orange too | Describe what is visible | `fixed` |
| COPY-13 | `Layout.tsx:69`, `common.json:47-49` | In the Turkish footer "Git" reads as the word "go", and "Ekip araçları" can be read as "team vehicles" | "Kod deposu (Git)", "Üyeler için" | `fixed` |
| COPY-14 | `common.json:36` | The History description promises events, but the page has none | Say that the page is being prepared; the club's own statement "founded in 2021" may be used | `fixed` |
| COPY-15 | `common.json:32,52` | The Team description promises alumni who are not there. The Home description only repeats the menu | Describe the content of the page | `fixed` |

---

## 2. One thing, several names

| ID | Where | What is wrong | What is right | Status |
|---|---|---|---|---|
| COPY-16 | `Home.tsx:69,85` | English texts say "Fen Lisesi", the footer says "Science High School" | "Science High School" (decided 2026-12-08) | `fixed` |
| COPY-17 | `Layout.tsx:58` | The footer names only the school. On every page except Home the full club name appears nowhere as text | Club and school in the footer | `fixed` |
| COPY-18 | `Home.tsx:68,69` | Home calls the VTOL the next goal, the project text calls the camera drone the next project. Home does not explain "VTOL" | "Our goal", with a short explanation | `fixed` |
| COPY-19 | `Home.tsx:84,85` | "About 40 students" here, "about 40 members" in the source and on Team. "Kültür kurmak" and "building projects" are not natural | "Members"; "kültür oluşturmak", "working on projects" | `fixed` |
| COPY-20 | `Home.tsx:43,129` | "Destekçilerimiz" on Home, "Sponsorlar" everywhere else. "Supporter" is also the name of the lowest sponsor level | "Sponsorlarımız" | `fixed` |
| COPY-21 | `Home.tsx:27,28` | Home speaks informally ("Firmaysan"), the Sponsors page formally | "Siz" in sentences, a short command on buttons | `fixed` |
| COPY-22 | `Home.tsx:18`, `projects:32,33` | Cenan is called "dron", "Quadcopter", "dört rotorlu İHA" and "dört rotorlu dron" | "Dron"; as type "Quadcopter (dört rotorlu)" | `fixed` |
| COPY-23 | `projects:54-59` | Camera drone: the ending in "Quadcopter'a" is wrong, the English is not natural, and ArUco is not explained | "Dron"; explain ArUco as black-and-white squares that a camera can read | `fixed` |
| COPY-24 | `projects:74,75` | VTOL: the last Turkish sentence does not say who lands | Name the aircraft | `fixed` |
| COPY-25 | `projects:45,46` | "Kulübümüzün CNC projesi." only repeats the title | What does the machine do? | `needs the team`. The text now says that details are coming |
| COPY-26 | `Team.tsx:87-94` | The text names two team coordinators, the boxes beside it do not | A box for them; order as in § 4.1 and § 4.3 | `fixed` |
| COPY-27 | `Team.tsx:97,98` | "Sprint" and "Planka" are not explained | Half a sentence for each | `fixed` |
| COPY-28 | `Home.tsx:104`, `Team.tsx:53` | "Uçuş kontrolcüsü" and "uçuş kontrol kartı" are the same part | "Uçuş kontrol kartı" | `fixed` |
| COPY-29 | `Team.tsx:87`, `Sponsors.tsx:49` | "Advisor teacher" is a word-for-word translation | "Teacher advisor" | `fixed` |
| COPY-30 | `common.json:25,36,40`, `Home.tsx:28,51,84` | "Kulübü'nün", "Lisesi’nde": Turkish spelling uses no apostrophe after the name of an institution. The site also mixes two kinds of apostrophe | "Kulübünün", "Lisesinde"; ’ everywhere | `fixed` |
| COPY-31 | `Home.tsx:25`, `Team.tsx:53` | "Electrical-Electronics" | "Electrical and Electronics" | `fixed` |
| COPY-32 | `projects:7,20` | Bartu and Canan are "aircraft" here and "aeroplanes" on Home | "Aeroplane" | `fixed` |
| COPY-33 | `Home.tsx:25`, `Team.tsx:50-57` | Lists begin with Mekanik, sentences with yazılım | One order everywhere, see § 4 | `fixed` |

---

## 3. Small things and missing texts

| ID | Where | What is wrong | What is right | Status |
|---|---|---|---|---|
| COPY-34 | `Home.tsx:79`, `Team.tsx:91`, `Sponsors.tsx:42` | "Biz kimiz", "Nasıl çalışıyoruz" and "Neden destek olmalısınız" are questions without a question mark | Add it; in English only "Why support us?" | `fixed` |
| COPY-35 | `Sponsors.tsx:44` | The first reason for sponsors is a heavy sentence in Turkish | Shorter; the English is fine | `fixed` |
| COPY-36 | `Team.tsx:64` | "~40 üye · … · mezunlar": "~" is a technical sign, and there are no alumni yet | "Yaklaşık 40 üye · 5 departman" | `fixed` |
| COPY-37 | `Team.tsx:139-153` | The alumni table consists of filler rows | A sentence until there is data | `fixed` |
| COPY-38 | `Home.tsx:17,19`, `Team.tsx:118` | A dash stands where a value is unknown | Leave the row out | `fixed` |
| COPY-39 | `Team.tsx:53,55,56` | A sentence changes its grammar halfway, "PR" is not explained, "communication" should be "communications" | Correct; check § 4.7.2 and § 4.7.4 | `fixed` |
| COPY-40 | `Home.tsx:19`, `projects:6` | Only here is Bartu a "model" aeroplane. "Ahşap hazır gövde" has the wrong word order | "Hazır ahşap gövde", no "model" | `fixed` |
| COPY-41 | `Projects.tsx:23` | "Atölye projelerimiz": there is one | Singular | `fixed` |
| COPY-42 | `projects`, `tags` | The tags exist only in Turkish. They are not shown today | English forms before they are shown | `open`. The tags are not shown; English forms are needed only before that |
| COPY-43 | `en/common.json:14,17` | "On its way", "Back to home" | "Is being prepared", "Back to the home page" | `fixed` |
| COPY-44 | `History.tsx:16` | English dates would appear in the American form | British form | `fixed` |
| COPY-45 | logo of Unique Automatic Doors | One detail in the text inside the logo should be checked with the sponsor | Ask the sponsor; only they can supply another file | `needs the team` |
| COPY-46 | whole site | Missing: founding story, names for the leadership, measurements and status of the aircraft, a thank-you line and the contact for sponsors. History and CNC do not have the three facts that every page needs | See `docs/project/GEREKEN-METINLER.md` | `needs the team`. H10, H11, H12, H31 |
| COPY-47 | project pages | Bartu, Canan and Cenan have the same page title in Turkish and English | They are names | `kept on purpose` |

---

## 4. Words to use

| Meaning | Turkish | English |
|---|---|---|
| Club, full name | Turan Havacılık ve Bilişim Kulübü (Kulübünün, Kulübünü) | the Turan Aviation and Informatics Club |
| Club, short name: logo and main heading only | TURAN İHA Kulübü | TURAN UAV Club |
| School | Hacı Şöhret Demiröz Fen Lisesi (Lisesinde) | Hacı Şöhret Demiröz Science High School |
| Size | yaklaşık 40 üye | about 40 members |
| Departments, in this order | mekanik, elektrik-elektronik, yazılım, tasarım, PR (halkla ilişkiler) | mechanical, electrical and electronics, software, design, PR (public relations) |
| Roles | takım koordinatörü, takım kaptanı, departman kaptanı | team coordinator, team captain, department captain |
| Supervision | danışman öğretmen, okul müdürlüğü | teacher advisor, school administration |
| Companies that help | sponsor | sponsor |
| Aircraft in general | hava aracı, insansız hava aracı (İHA) | aircraft, unmanned aircraft (UAV) |
| Bartu, Canan | sabit kanatlı uçak | fixed-wing aeroplane |
| Cenan | dron | drone |
| Flight electronics | uçuş kontrol kartı | flight controller |
| VTOL | dikey kalkıp inebilen hava aracı (VTOL) | vertical take-off and landing aircraft (VTOL) |
| ArUco | ArUco işaretçisi | ArUco marker |
| Not ready yet | yakında, hazırlanıyor | coming soon, being prepared |

---

## 5. Checked and fine

- English spelling has no mistakes and is British throughout. Almost everything exists in both languages.
- Club and school names in Turkish, the five departments and the airframe facts of the three aircraft agree with their sources.
- "Türkçeye", "hikâyesi" and "VTOL'a" are spelled correctly, and "kaptan" is used throughout.
