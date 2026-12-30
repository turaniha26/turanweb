# TURAN UAV — Web Sitesi Projesi
## Claude için Tam Devir Dosyası

> **Bu dosya tek başına yeterlidir.** Claude'a verirken önceki sohbeti anlatmana gerek yok.
> Tarih: 5 Aralık 2026 · Durum: Planlama tamamlandı, kod yazılmadı.
> **Not (5 Aralık 2026):** Bu dosya tarihsel planlama kaydıdır. Güncel durum, cevaplanan kararlar ve uygulama günlüğü için `docs/system/ARCHITECTURE.md` esas alınır.
> **Not (30 Aralık 2026):** İşi devralan yeni bir model ya da geliştirici bu dosyayla değil, `docs/ai/MODEL-HANDOFF.md` ile başlar.

---

## 0. Bu dosya nasıl kullanılır

1. Bu dosyanın tamamını Claude'a yükle (veya içeriğini yapıştır).
2. Sonuna şu cümleyi ekle: *"Bu devir dosyasını okudun. Bölüm 14'teki talimatlara göre devam et."*
3. Claude'a **kod yazdırmadan önce** Bölüm 12'deki açık kararları sor. Bu maddeler bilerek açık bırakıldı; varsayımla geçilmesi projeyi yanlış yöne götürür.

Dosyanın amacı iki şey: (a) projenin tüm bağlamını kayıpsız aktarmak, (b) Claude'un "genel geçer güzel bir site" üretmesini engelleyecek kısıtları net koymak.

---

## 1. Proje özeti

TURAN, yeni kurulmuş bir insansız hava aracı (UAV) ekibidir. İki parçalı bir web sitesi istiyorlar:

- **Halka açık site:** projeler, ekip üyeleri, ekip geçmişi, sponsorlar. Türkçe + İngilizce.
- **Üye paneli:** davetle giriş, ajanda/takvim ve devam eden görevler.

Kritik kısıt: site **"AI yapmış" gibi görünmemeli**. Ekip bunu açıkça ve birkaç kez belirtti. Bu, estetik bir tercih değil, projenin kabul kriteri.

Ekip teknik olarak yeni. Hedef: **1 ay içinde halka açık site yayında.** Panel ikinci faza bırakıldı.

---

## 2. Ekip ve kısıtlar

| Konu | Durum |
|---|---|
| Ekip büyüklüğü | 4+ kişi, ayrı roller |
| Deneyim | Stack'e yeni (React/Node/Postgres) |
| Deadline | 4 hafta (halka açık site), +3 hafta (panel) |
| Sunucu | 4 GB RAM / 2 vCPU, nginx kurulu, Docker mevcut |
| Marka | Logo + palet + genel yön **var**; font **seçilmedi** |
| Tasarım aracı | Illustrator (sadece logo/ikon/diyagram için, ekran tasarımı için değil) |
| Frontend kalite aracı | Impeccable |
| Medya | Uçuş videoları/fotoğrafları harici (YouTube) |
| Git | GitHub (Gitea planı iptal edildi) |

**Ekip için önemli olan:** soyut mimari değil, **kim neyi ne zaman yapacak** listesi. Bölüm 10 bu yüzden var.

---

## 3. Kesinleşmiş kararlar

Bunlar tartışıldı ve kapatıldı. Claude bunları sorgulamadan uygulamalı; değiştirmek isterse **gerekçesiyle birlikte önermeli**, sessizce değiştirmemeli.

| # | Karar | Gerekçe | Değiştirilebilir mi |
|---|---|---|---|
| 1 | Vite + React + TypeScript | Statik build, hızlı, GitHub Pages'e uygun | Hayır |
| 2 | React Router | Çok sayfalı yapı, derin link | Hayır |
| 3 | react-i18next | TR/EN, namespace bazlı çeviri | Hayır |
| 4 | TanStack Query | Sunucu durumu önbelleği, panelde kritik | Hayır |
| 5 | react-hook-form + Zod | Form doğrulama, Zod şemaları backend ile ortak | Hayır |
| 6 | CSS Modules + design tokens | **UI kütüphanesi yok.** shadcn/MUI/AntD kullanılmayacak | Hayır |
| 7 | Node 24 + Express 5 + TypeScript | Ekip Node biliyor, Express en yaygın | Hayır |
| 8 | Prisma + PostgreSQL | Migration + tip güvenliği | Hayır |
| 9 | Postgres ayrı container | Planka'nın DB'siyle karışmayacak | Hayır |
| 10 | Oturum: sunucu taraflı session + httpOnly cookie | JWT yok. İptal edilebilirlik ve basitlik | Hayır |
| 11 | Davet: tek kullanımlık token linki, SMTP yok | E-posta altyapısı kurmak 1 ayı yer | Hayır |
| 12 | Planka = görevlerin tek doğru kaynağı | İki yönlü senkron yok, sadece okuma + derin link | Hayır |
| 13 | Monorepo, npm workspaces | Tek repo, ortak tipler, tek CI | Hayır |
| 14 | Zod şemaları = çalıştırılabilir API sözleşmesi | `packages/shared` içinde, iki taraf da aynı şemayı kullanır | Hayır |
| 15 | 3D hero: önce ön-render video loop | WebM + MP4 + poster, <2 MB. Gerçek R3F 2. fazda | Evet (bkz. Bölüm 12) |
| 16 | Faz 1 = sadece halka açık site | Panel 5–7. hafta | Hayır |
| 17 | TypeScript (JS değil) | Hata yakalama, ortak sözleşme, editör yardımı, güvenli refactor | Hayır |

**TypeScript kararının gerekçesi (ekip yeni olduğu için önemli):** öğrenme maliyeti ~1 hafta, karşılığında derleme zamanında hata yakalama + editörde otomatik tamamlama + iki geliştiricinin aynı veri şeklini kullanması. Çalışma zamanı performans farkı yok.

---

## 4. Mimari

### 4.1 Monorepo yapısı

```
turan-web/
├── .github/workflows/          # CI + Pages deploy
├── frontend/                   # Vite + React + TS
│   ├── src/
│   │   ├── app/                # router, providers
│   │   ├── pages/              # Home, Projects, Team, History, Sponsors
│   │   ├── components/         # yerel, tekrar kullanılan
│   │   ├── features/           # hero, hero-video, project-grid...
│   │   ├── lib/
│   │   │   ├── data/           # static + api adaptörleri
│   │   │   ├── i18n/
│   │   │   └── seo/
│   │   └── styles/             # tokens.css, reset.css
│   └── public/
├── backend/                    # Express 5 + Prisma
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/         # auth, rate-limit, error
│   │   └── lib/
│   └── prisma/
│       ├── schema.prisma
│       ├── migrations/
│       └── seed.ts
├── packages/shared/            # Zod şemaları + tipler
│   └── src/
│       ├── projects.ts
│       ├── team.ts
│       ├── agenda.ts
│       └── auth.ts
├── content/                    # gerçek içerik (JSON/MD)
│   ├── projects/
│   ├── team/
│   ├── history/
│   └── sponsors/
├── docs/
│   ├── PRODUCT.md              # Impeccable init çıktısı
│   ├── DESIGN.md               # Impeccable document çıktısı
│   └── AGENTS.md               # 10 sert kural
└── package.json                # workspaces
```

### 4.2 Katmanlar

```
[Tarayıcı]
   │
   ├── Faz 1 (GitHub Pages):  React → content/*.json (build'e gömülü)
   │
   └── Faz 2 (VPS):          React → nginx → /api → Express → Prisma → Postgres
                                                      │
                                                      └── Planka (salt okunur)
```

### 4.3 Veri katmanı: iki modlu tek arayüz

En önemli mimari karar bu. Bileşenler hangi modda olduklarını **bilmez**.

```ts
// frontend/src/lib/data/index.ts
export const data = import.meta.env.VITE_DATA_MODE === 'api'
  ? apiAdapter
  : staticAdapter;
```

Her iki adaptör de **aynı Zod şemasını** döndürür. Böylece GitHub Pages'ten VPS'e geçiş bir "yeniden yazma" değil, bir **ortam değişkeni değişikliği** olur.

`content/` içindeki JSON'lar CI'da aynı Zod şemasıyla doğrulanır. Yani önizleme verisi API sözleşmesinden kopamaz.

---

## 5. Veritabanı şeması

Tasarım kararı: **çeviri tablosu yok.** Her metin alanı `_tr` / `_en` olarak açıkça yazılır. Sebep: 2 dil için join karmaşıklığı gereksiz, sorgular okunabilir kalıyor.

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String              // argon2id
  name          String
  role          Role      @default(MEMBER)
  plankaUserId  String?             // Planka kullanıcı eşleşmesi
  createdAt     DateTime  @default(now())
  sessions      Session[]
}

enum Role { ADMIN  LEAD  MEMBER }

model Session {
  id         String   @id            // rastgele 256-bit, cookie'de bu var
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  expiresAt  DateTime
  createdAt  DateTime @default(now())
  userAgent  String?
  ip         String?
}

model Invite {
  id         String    @id @default(cuid())
  email      String
  tokenHash  String    @unique       // token'ın kendisi değil, hash'i
  role       Role      @default(MEMBER)
  expiresAt  DateTime
  usedAt     DateTime?
  createdBy  String
}

model Project {
  id             String   @id @default(cuid())
  slug           String   @unique
  titleTr        String   @map("title_tr")
  titleEn        String   @map("title_en")
  summaryTr      String   @map("summary_tr")
  summaryEn      String   @map("summary_en")
  bodyTr         String?  @map("body_tr")
  bodyEn         String?  @map("body_en")
  year           Int
  status         String              // concept | prototype | flight-tested
  tags           String[]            // Postgres text[]
  links          Json                // { youtube, github, pdf }
  coverImage     String?
  plankaBoardId  String?             // panelde bu projenin görevleri
  sort           Int      @default(0)
  published      Boolean  @default(true)
}

model TeamMember {
  id         String   @id @default(cuid())
  slug       String   @unique
  name       String
  roleTr     String   @map("role_tr")
  roleEn     String   @map("role_en")
  bioTr      String?  @map("bio_tr")
  bioEn      String?  @map("bio_en")
  photoUrl   String?
  links      Json     // { linkedin, github, email }
  sort       Int      @default(0)
  active     Boolean  @default(true)
}

model HistoryEvent {
  id       String   @id @default(cuid())
  date     DateTime
  titleTr  String   @map("title_tr")
  titleEn  String   @map("title_en")
  bodyTr   String?  @map("body_tr")
  bodyEn   String?  @map("body_en")
  imageUrl String?
  sort     Int      @default(0)
}

model Sponsor {
  id       String  @id @default(cuid())
  name     String
  logoUrl  String
  url      String?
  tier     String  // platinum | gold | silver | supporter
  sort     Int     @default(0)
}

/// Planka listesi -> panelde gösterilecek durum
model TaskListMap {
  plankaListId String @id
  status       String  // todo | doing | review | done
  labelTr      String
  labelEn      String
  sort         Int
}
```

**Bilinçli olarak olmayan tablo: `Task`.** Görevler Planka'da yaşar. Burada kopyalamak, iki kaynak arasında kaçınılmaz bir sapma yaratır.

---

## 6. API sözleşmesi

Tüm yanıtlar `packages/shared` içindeki Zod şemalarıyla doğrulanır.

### Halka açık
```
GET  /api/projects                 → Project[]
GET  /api/projects/:slug           → Project
GET  /api/team                     → TeamMember[]
GET  /api/history                  → HistoryEvent[]
GET  /api/sponsors                 → Sponsor[]
GET  /api/meta                     → { lastUpdated, counts }
```

### Kimlik
```
POST /api/auth/login               { email, password } → Set-Cookie: sid
POST /api/auth/logout              → 204
GET  /api/auth/me                  → { user } | 401
POST /api/auth/accept-invite       { token, name, password } → Set-Cookie: sid
```

### Panel (giriş gerekli)
```
GET  /api/agenda?from=&to=         → AgendaItem[]
GET  /api/tasks?boardId=           → Task[]        // Planka'dan, 60s cache
GET  /api/agenda.ics               → text/calendar // abone olunabilir takvim
```

### Yönetim (ADMIN/LEAD)
```
POST   /api/admin/invites          { email, role } → { url }   // link tek sefer gösterilir
DELETE /api/admin/invites/:id
GET    /api/admin/users
PATCH  /api/admin/users/:id/role
```

### Güvenlik notları
- `argon2id` ile şifre hash'i
- Rate limit: login 5/dk/IP, invite 20/saat/kullanıcı
- `helmet` güvenlik başlıkları
- Cookie: `httpOnly`, `secure`, `sameSite=lax`, `path=/`
- CSRF: `sameSite=lax` + origin kontrolü (ek token katmanı 1. fazda gereksiz)
- Davet token'ı DB'de **hash'li** durur, link bir kez gösterilir

---

## 7. Barındırma: GitHub Pages → VPS

### 7.1 Ne nerede çalışır

| Bileşen | GitHub Pages | VPS |
|---|---|---|
| Halka açık site | ✅ | ✅ |
| Üye paneli | ❌ | ✅ |
| API | ❌ | ✅ |
| Veritabanı | ❌ | ✅ |

### 7.2 Geçişi bedava yapan karar: özel alt alan adı

```
preview.turanteam.tr  → CNAME → kullanici.github.io   (Pages)
turanteam.tr          → ileride VPS
```

`kullanici.github.io/repo-adi/` şeklinde yayınlanırsa base path `/repo-adi/` olur, VPS'te `/` olur ve **paylaşılmış tüm linkler kırılır**. Alt alan adı bunu tamamen ortadan kaldırır: base her iki yerde de `/`.

Ek fayda: `preview.` adresi VPS'e geçtikten sonra da kalır, kalıcı staging olur.

### 7.3 Ortam değişkenleri

```bash
# Faz 1 (Pages)
VITE_DATA_MODE=static
VITE_API_URL=
VITE_ENABLE_PANEL=false

# Faz 2 (VPS)
VITE_DATA_MODE=api
VITE_API_URL=
VITE_ENABLE_PANEL=true
```

`VITE_API_URL` boş = aynı origin. VPS'te nginx `/api` proxy'si yapar, CORS derdi olmaz.

### 7.4 Pages'e özgü üç teknik detay

1. **SPA fallback:** build sonrası `dist/index.html` → `dist/404.html` kopyalanır. Pages'te sunucu tarafı rewrite yok.
2. **Panel kapalıyken:** `/members` rotası build'e hiç alınmaz veya "bu bölüm yayın ortamında kapalı" ekranı gösterir. Yarım çalışan bir giriş ekranı, olmayan giriş ekranından kötüdür.
3. **Video barındırılmaz:** Pages'te 1 GB site limiti var. YouTube kararı zaten doğruydu, artık zorunlu.

### 7.5 Dikkat

- **Repo public olmak zorunda** (ücretsiz hesapta Pages yalnızca public repodan yayınlanır). Bu yüzden `content/` içine **asla** üye e-postası, şifre veya davet verisi konmaz.
- Pages'te özel HTTP başlığı (CSP vb.) ayarlanamaz. Panel orada olmadığı için açık oluşmaz; başlıklar VPS'te nginx'te tanımlanır.
- Gitea Actions → GitHub Actions: workflow dizini `.gitea/workflows/` yerine `.github/workflows/`.

### 7.6 VPS'e geçiş kontrol listesi

Değişen:
- DNS: apex kaydı VPS IP'sine
- `VITE_DATA_MODE=api`, `VITE_ENABLE_PANEL=true`
- Backend + Postgres container'ları ayağa kalkar
- nginx: `/api` proxy + `try_files $uri /index.html`
- Workflow'a SSH deploy adımı eklenir

Değişmeyen:
- Tüm React kodu, tüm tasarım, tüm içerik, tüm build komutu
- `preview.turanteam.tr` (staging olarak kalır)

---

## 8. Tasarım sistemi ve "AI slop" stratejisi

### 8.1 Temel ilke

AI slop bir CSS problemi değil, bir **karar vermeme** problemidir. Ajan karar vermediğinde istatistiksel ortalamaya döner. Çözüm: kararları önceden yazmak.

İki dosya bunu taşır ve **repoda commit edilir**:

- `docs/design/PRODUCT.md` — kim için, ne işe yarıyor, kısıtlar
- `docs/design/DESIGN.md` — tipografi ölçeği, renk rolleri, boşluk ritmi, motion kuralları, yasaklar

Bu iki dosya, kurulu skill'lerden daha önemli. Skill unutulur, `docs/design/DESIGN.md` her oturumda okunur.

### 8.2 "Üç gerçek" kuralı

Siteyi AI'dan ayıran şey bu. `docs/design/DESIGN.md`'ye madde olarak girer:

1. Her sayfada **en az 3 doğrulanabilir gerçek** (tarih, ölçüm, yarışma sonucu, uçuş süresi).
2. Her görsel **ekibin kendi çekimi** veya lisansı belgelenmiş.
3. Hiçbir sayı **kaynaksız** yayınlanmaz.

Yasaklı içerik: "sınırları aşan yenilikçi çözümler" tipi boş cümleler, uydurma verimlilik yüzdeleri, stok "drone tutan takım elbiseli adam" fotoğrafı.

### 8.3 Font durumu

Öneri: **Space Grotesk** (display) + **IBM Plex Sans** (gövde) + **JetBrains Mono** (sayılar).
Türkçe glif testi: `Iğdır Şişli Öğün İstanbul ıığşçöü`

**Açık uyarı:** Space Grotesk, anti-slop kataloglarında "tasteful free font" klişesi olarak listeleniyor (Geist, Instrument Serif, Fraunces ile birlikte). Bu *yasak* değil, ama **bilinçli** kullanılmalı: ya gerekçesi `docs/design/DESIGN.md`'ye yazılır, ya alternatif seçilir. Bkz. Bölüm 12.

### 8.4 Hero

Faz 1: ön-render edilmiş video loop.
- `hero.webm` (VP9) + `hero.mp4` (H.264) + `hero-poster.avif`
- Toplam < 2 MB, `preload="metadata"`, `muted`, `playsinline`, `loop`
- `prefers-reduced-motion: reduce` → poster görseli, video yok
- Mobilde video yerine poster (bant genişliği)

Faz 2: gerçek R3F/Three.js sahnesi, aynı yer tutucunun arkasına.

---

## 9. Araç zinciri: doğrulanmış repo araştırması

Aşağıdaki veriler 4 Aralık 2026'da GitHub API'sinden çekildi (yıldız, lisans, son commit). Yıldız sayısı kalite kanıtı değildir.

### 9.1 Zihinsel model: üç katman

| Katman | Soru | Araçlar |
|---|---|---|
| **A. Yön** | Sayfa neye benzemeli? | Impeccable, Hallmark, Taste, Superdesign |
| **B. Kapı** | Bu çıktı slop mu? | Gesso, unprompted, unslop, avoid-ai-design |
| **C. Zanaat** | Detay doğru mu? | Emil Kowalski, genjutsu, Lighthouse |

**Kural: her katmandan en fazla bir araç.** İki yön aracı = çelişen talimatlar = üçüncü bir ortalama = slop.

### 9.2 Tam liste ve kararlar

| Repo | ★ | Lisans | Ne yapar | Karar |
|---|---|---|---|---|
| `pbakaus/impeccable` | 122.039 | MIT | 24 komut, `critique`/`audit`, 62 deterministik kural, `docs/design/PRODUCT.md` + `docs/design/DESIGN.md` üretir | **KUR** (çekirdek) |
| `Nutlope/hallmark` | 66.875 | MIT | 50 tema, hero'yu tek başına kurup erken inceler, 8 genişlikte `sloplint`, "hiçbir şey uydurma" pre-flight | **SEÇ** (yön aracı, sadece `custom` mod) |
| `Leonxlnx/taste-skill` | 125.603 | MIT | Sanat yönü + referans görsel + tarayıcı doğrulaması | **ALTERNATİF** (Hallmark yerine) |
| `funboy322/avoid-ai-design` | 186 | MIT | 81 "tell" kataloğu, `docs/design/DESIGN.md` ile sayfa kaymasını engeller | **OKU** (katalog), kurulum opsiyonel |
| `Gesso-Build/skills` | 96 | MIT | 73 çalıştırılabilir kural, HTML denetimi, CI exit code, idempotent fix | **KUR** (CI kapısı) |
| `mocasus/unprompted` | 646 | MIT | 67 yön kuralı + 7 arketip + pre-commit hook + GitHub Action + kontrast çözücü | **ALTERNATİF** (Gesso yerine) |
| `avivgerz-hue/unslop` | 80 | MIT | 72 kural, 0–100 skor, 4 formatta token ihracı, OpenCode desteği | **ATLA** (Faz 1) |
| `Laith0003/ux-skill` | 116 | MIT | 171 kural, font/palet manifestleri, Python, TR README | **REFERANS** (kurma, font/palet sorularında bak) |
| `AThevon/genjutsu` | 946 | MIT | Motion/Three.js skill'leri, kod öncesi "etkileşim tezi" onayı | **OPSİYONEL** (sadece hero) |
| `emilkowalski/skills` | 62.749 | MIT | Animasyon zanaatı: easing, süre, hangi property animate edilmez | **KUR** |
| `superdesigndev/superdesign-skill` | 1.116 | — | Canvas üzerinde tasarım taslağı, harici hesap gerekir | **ATLA** |
| `vercel-labs/skills` | 42.361 | MIT | Skill kurucusu (`npx skills add`), OpenCode destekli | **ARAÇ** |
| `DavidHDev/react-bits` | 53.468 | NOASSERTION | Hazır animasyonlu React bileşenleri | **KURMA** (slop kaynağı) |

### 9.3 TURAN için nihai set: 4 araç

```yaml
Yön:    pbakaus/impeccable
Kapı:   @gessobuild/anti-slop
Zanaat: emilkowalski/skills
Okuma:  avoid-ai-design kataloğu (kurulmadan)
```

Opsiyonel, tek bir tanesi: Hallmark (`custom` mod) **veya** Taste.

### 9.4 Kurulum komutları

```bash
# 1. Impeccable
npx impeccable install
# ajanı yeniden başlat
/impeccable init          # -> docs/design/PRODUCT.md
/impeccable document      # -> docs/design/DESIGN.md
/impeccable critique hero # tek hedef, dar kapsam

# 2. Gesso anti-slop (CI kapısı)
npx -y @gessobuild/anti-slop install
npm run build
npx -y @gessobuild/anti-slop check dist/ --marketing

# 3. Emil Kowalski motion
npx skills@latest add emilkowalski/skills
/emil:review-animations
/emil:remove-animations

# 4. Katalog okuması (kurulum yok)
# https://github.com/funboy322/avoid-ai-design/blob/main/references/ai-tells-catalog.md

# Opsiyonel yön aracı
npx skills add nutlope/hallmark -g --agent opencode
```

### 9.5 Araç zincirinin sınırı

- Gesso HTML'i anlar, CSS Modules semantiğini anlamaz.
- `pass` sonucu "iyi tasarım" demek değil; sadece bilinen 73 tuzağa düşülmediği anlamına gelir.
- Kural seti Anglo-editoryal: Türkçe tipografi sorunlarını (İ/i dönüşümü, kesme işareti) bilmez.
- Hiçbiri içeriği düzeltmez. Bölüm 8.2'deki "üç gerçek" kuralı araçlardan daha etkilidir.

---

## 10. Plan ve görev listesi

### 10.1 Roller

| Kod | Rol | Sorumluluk |
|---|---|---|
| R1 | Altyapı | repo, CI, deploy, nginx, Docker, DNS |
| R2 | Arayüz | React bileşenleri, routing, veri katmanı |
| R3 | Tasarım | tokens, `docs/design/DESIGN.md`, Illustrator varlıkları, hero |
| R4 | İçerik | TR/EN metin, `content/*.json`, fotoğraf seçimi |

> İsimler henüz atanmadı. Claude, plan yaparken bu kodları kullanmalı; isim uydurmamalı.

### 10.2 Faz 1 — 4 hafta

**Hafta 1: temel**
- [ ] R1: GitHub repo + branch koruması + `npm workspaces` iskeleti
- [ ] R1: `.github/workflows/ci.yml` (lint + typecheck + build)
- [ ] R2: Vite + React + TS + Router + i18next kurulumu
- [ ] R2: `lib/data` adaptör arayüzü (static + api iskeleti)
- [ ] R3: `tokens.css` (renk, tipografi, boşluk, motion)
- [ ] R3: Impeccable `init` + `document` → `docs/design/PRODUCT.md`, `docs/design/DESIGN.md`
- [ ] R4: `content/` şeması + ilk 3 proje, 4 ekip üyesi, 5 geçmiş olayı

**Hafta 2: hero ve ana sayfa**
- [ ] R3: hero videosu (Illustrator/After Effects → WebM+MP4+poster, <2 MB)
- [ ] R2: Hero bileşeni (reduced-motion fallback dahil)
- [ ] R2: ana sayfa bölümleri: özet, öne çıkan projeler, ekip şeridi, sponsorlar
- [ ] R4: tüm TR metinleri + EN çevirileri
- [ ] R3: `/impeccable critique hero` + düzeltme

**Hafta 3: içerik sayfaları**
- [ ] R2: `/projects`, `/projects/:slug`
- [ ] R2: `/team`, `/history`, `/sponsors`
- [ ] R2: dil değiştirici + `hreflang` + `lang` attribute
- [ ] R3: responsive geçiş (360 / 768 / 1280 / 1920)
- [ ] R3: `critique` döngüsü, bölüm bölüm
- [ ] R1: Pages deploy workflow (CNAME + 404.html kopyası)

**Hafta 4: kalite ve yayın**
- [ ] R1: CI'a kalite kapısı: `gessobuild check dist/`
- [ ] R1: Lighthouse CI bütçesi (perf ≥ 90, a11y ≥ 95)
- [ ] R2: axe-core ile erişilebilirlik testi
- [ ] R2: SEO: sitemap, OG görselleri, meta
- [ ] R3: son `polish` + `harden` geçişi
- [ ] R4: içerik son okuma, "üç gerçek" kontrolü
- [ ] Tümü: `preview.turanteam.tr` yayında

### 10.3 Faz 2 — hafta 5–7

- [ ] R1: VPS'te Postgres + backend container, nginx `/api` proxy
- [ ] R2: login, davet kabul, oturum yönetimi
- [ ] R2: ajanda görünümü + `.ics` aboneliği
- [ ] R2: görev panosu (Planka salt okunur + derin link)
- [ ] R1: yedekleme (günlük `pg_dump`) + temel izleme
- [ ] R1: DNS geçişi, `preview.` staging olarak kalır

### 10.4 Bağımlılık sırası

```
repo/CI → tokens + DESIGN.md → veri adaptörü → hero → sayfalar → kalite kapısı → yayın
```

Tasarım sistemi (tokens + `docs/design/DESIGN.md`) hero'dan **önce** bitmeli. Aksi halde hero'yu iki kez yaparsınız.

---

## 11. Riskler

| Risk | Etki | Önlem |
|---|---|---|
| İçerik gecikmesi | En yüksek. Site boş görünür | Hafta 1'de gerçek içerik toplanır, placeholder metin yasak |
| Hero videosu şişer | Performans çöker | 2 MB bütçe, CI'da dosya boyutu kontrolü |
| Ekip TypeScript'e takılır | 3–4 gün kayıp | Hafta 1'de 2 saatlik onboarding, `any` yasağı gevşek tutulur |
| Skill çorbası | Çelişen talimatlar | Katman başına 1 araç, toplam 4 |
| Panel Faz 1'e sızar | Yayın gecikir | `VITE_ENABLE_PANEL=false` build'de zorunlu |
| Public repo'ya sır sızması | Güvenlik | `.env` gitignore, `content/` içinde kişisel veri yok, secret scanning açık |
| Planka API değişir | Panel kırılır | Adaptör katmanı + 60s cache, UI doğrudan Planka'ya bağlanmaz |

---

## 12. Açık kararlar (Claude'un sorması gerekenler)

Bunlar bilerek cevapsız. Varsayımla geçilmemeli.

1. **Repo adresi:** GitHub org/repo adı nedir? Public mi olacak?
2. **Alt alan adı:** `preview.turanteam.tr` onaylandı mı, başka isim mi?
3. **DNS erişimi:** Kim yönetiyor, Cloudflare mi registrar mı?
4. **Planka:** sürüm, board ID'leri, API token'ı kimde? Listeler hangi durumlara denk geliyor?
5. **Rol isimleri:** R1–R4 kodları gerçek kişilere atandı mı?
6. **Font:** Space Grotesk bilinçli olarak korunacak mı (gerekçesi `docs/design/DESIGN.md`'ye yazılır), yoksa alternatif mi bakılacak?
7. **Hero:** ön-render video yeterli mi, yoksa Faz 1'de gerçek R3F mi isteniyor? (Öneri: video)
8. **Hero yön aracı:** Hallmark `custom` mu, Taste mi, hiçbiri mi?
9. **Sponsor durumu:** gerçek sponsor var mı, yoksa bölüm "destekçiler" olarak mı yayınlanacak?

---

## 13. Sözlük

| Terim | Anlam |
|---|---|
| **Monorepo** | Tek git deposunda birden fazla paket |
| **Workspace** | Monorepo içindeki bağımsız paket (`frontend`, `backend`) |
| **Zod** | Çalışma zamanında veri doğrulayan TS kütüphanesi |
| **Şema** | Verinin şekli ve kuralları; burada iki tarafın ortak sözleşmesi |
| **Prisma migration** | Veritabanı şemasındaki değişikliğin versiyonlu dosyası |
| **Seed** | Veritabanını başlangıç verisiyle doldurma |
| **httpOnly cookie** | JavaScript'in okuyamadığı çerez; oturum için en güvenli yöntem |
| **Adapter** | Aynı arayüzü farklı kaynaklara bağlayan kod katmanı |
| **SPA fallback** | Sunucuda dosya bulunamayınca `index.html` döndürme |
| **CNAME** | Alan adını başka bir adrese yönlendiren DNS kaydı |
| **Design token** | Renk/boşluk/font gibi tasarım kararlarının değişken hali |
| **Slop** | AI'ın karar vermeden ürettiği, tanınabilir ortalama tasarım |
| **CI gate** | Test/denetim başarısızsa birleştirmeyi engelleyen otomatik kontrol |
| **R3F** | React Three Fiber, React içinde Three.js |

---

## 14. Claude'a talimat

Bu dosyayı okuduktan sonra şu sırayı izle:

1. **Önce sor, sonra yaz.** Bölüm 12'deki 9 maddeyi tek seferde sor. Cevaplanmadan kod üretme.
2. **Kararları koru.** Bölüm 3'teki 17 karar bağlayıcı. Birini değiştirmek istiyorsan gerekçeni yaz ve onay al.
3. **Tek seferde tek parça.** Bu ekip yeni. Her adımda: ne yapıyoruz, neden, hangi dosya, nasıl test edilir.
4. **Türkçe açıkla, kod İngilizce.** Değişken adları, commit mesajları, dosya adları İngilizce; açıklamalar Türkçe.
5. **`docs/design/DESIGN.md`'yi kaynak kabul et.** Görsel bir karar gerektiğinde önce oraya bak; yoksa ekle, uydurma.
6. **Slop uyarılarına uy.** Yasak: mor/indigo gradyan, gradient text, her yerde `rounded-2xl shadow-lg`, ortalanmış hero + 3 ikon kartı, `Inter` tek başına, `01/02/03` dekoratif numaralar, uydurma istatistik, stok fotoğraf.
7. **Gerçek veri yoksa yer tutucu kullan ve işaretle.** `TODO(content): ...` şeklinde. Sessizce uydurma.
8. **Kapsamı koru.** Faz 1'de panel, auth, Planka yok. Bu dosyalar açılsa bile `VITE_ENABLE_PANEL=false` iken build'e girmemeli.
9. **Bitti kriteri olmadan görev kapatma.** Her görevin "bitti" tanımı ölçülebilir olmalı (build geçiyor, Lighthouse ≥ 90, TR/EN metin tam, vb.).

İlk cevabında: Bölüm 12'nin cevaplarını iste, sonra Hafta 1'in görev listesini dosya dosya aç.

---

*Bu dosya `TURAN-UAV-Web-Sitesi-On-Plani.pdf` (17 sayfa, S1–S13 alt sistemleri) belgesinin yerini tutmaz, onu tamamlar. PDF yönetim/ekip sunumu içindir; bu dosya teknik devir içindir.*
