# Dosya Rehberi

Repo'daki her klasörün ve dosyanın ne işe yaradığını, teknik bilgi gerektirmeden anlatır. Her satır şu üç soruyu cevaplar: Bu ne? Kim dokunur? Dokunursam ne olur?

Teknik ve daha ayrıntılı sürümü: [`docs/system/REPO-MAP.md`](../system/REPO-MAP.md) (İngilizce).

**Kural:** Açık bir görevin rehberi `docs/guide/GOREV-<numara>-<kısa-ad>.md` olarak durur; görev bitince `docs/archive/`'e taşınır.

**Dokunma seviyeleri:**
🟢 Rahatça düzenleyebilirsin (içerik, metin, fotoğraf) · 🟡 Ne yaptığını biliyorsan düzenle · 🔴 Sorumlusuna sormadan dokunma

---

## Ana klasör (en üst)

| Dosya / klasör | Ne? | Kim dokunur? (R1 Özgür Kağan Üstün · R2 Muhammet Slek · R3 Şevval Yıldız · R4 Feryal Ceylin Erten) | Seviye |
|---|---|---|---|
| `README.md` | Repo'nun giriş sayfası, GitHub'da ilk görünen yazı. 🧭 tablosundaki tek tıkla açılan bağlantılarla fotoğraf yüklenir, içerik düzenlenir. Renkli klasör haritası da burada | Herkes okur | 🟡 |
| `CLAUDE.md` | Yapay zekâ asistanı Claude'un bu projede uyduğu kurallar | R1 | 🔴 |
| `AGENTS.md` | Aynı kuralların diğer yapay zekâ araçları (Codex, Cursor, Copilot gibi) için olanı | R1 | 🔴 |
| `SiteRevampadditions.md` | `SiteRevamp` dalındaki bütün değişikliklerin listesi | R1, R2 | 🟡 |
| `package.json` | Projenin kimlik kartı: hangi komutlar var, hangi Node sürümü gerekiyor | R1, R2 | 🔴 |
| `package-lock.json` | İndirilen kütüphanelerin tam sürüm listesi. Otomatik oluşur | Hiç kimse elle | 🔴 |
| `.nvmrc` | "Bu proje Node 24 ister" yazan tek satırlık dosya | R1 | 🔴 |
| `.gitignore` | GitHub'a **gönderilmeyecek** dosyaların listesi (gizli ayarlar, geçici dosyalar) | R1 | 🔴 |
| `.editorconfig`, `.gitattributes` | Dosyalar her bilgisayarda aynı biçimde kaydedilsin diye ayarlar | R1 | 🔴 |
| `.oxlintrc.json` | Kod yazım kontrolcüsünün kuralları | R1, R2 | 🔴 |
| `lighthouserc.json` | Sitenin hız ve erişilebilirlik puanını ölçen testin ayarları | R1 | 🔴 |
| `.github/` | GitHub'ın otomatik yaptığı işler (aşağıya bak) | R1 | 🔴 |
| `docs/` | Bütün belgeler | Herkes okur | 🟡 |
| `content/` | **Sitenin içeriği**: projeler, ekip, geçmiş, sponsorlar | R1, R2 (bilgileri R4 toplar) | 🟢 |
| `frontend/` | Web sitesinin kendisi (kod + fotoğraflar) | R1, R2 (görselleri R3 seçer) | 🟡 |
| `packages/shared/` | İçeriklerin kuralları (şemalar) | R2 | 🔴 |
| `scripts/` | Kontrol ve hazırlık programları | R1, R2 | 🔴 |
| `design/` | Illustrator gibi tasarım kaynak dosyaları. `design/archive/experiments/` içinde siteden kaldırılan animasyon denemeleri durur. Sitede yayınlanmaz | R1, R2 (R3 hazırlar) | 🟢 |
| `backend/` | 2. fazdaki üye paneli sunucusu. Şimdilik boş | R2 | 🔴 |

## `.github/`: otomatik işler

| Dosya | Ne yapar? | Seviye |
|---|---|---|
| `workflows/ci.yml` | Her push'ta her şeyi kontrol eder: kod hatası, içerik hatası, dosya boyutu, derleme, hazır sayfalar, Chrome'da deneme, hız testi. Sonuç GitHub Actions'ta **Check and publish** satırında yeşil ✓ ya da kırmızı ✗ olarak görünür. `main` dalında yeşilse siteyi `preview.turanteam.tr` adresine yayınlar; kırmızıysa eski site yayında kalır | 🔴 |
| `dependabot.yml` | Haftada bir, kullandığımız kütüphanelerin yeni sürümlerini GitHub'da öneri (pull request) olarak açar | 🔴 |

## `docs/`: belgeler

| Dosya | Ne? | Kime göre? |
|---|---|---|
| `docs/README.md` | Belgelerin dizini: "Ben şuyum, neyi okumalıyım?" | Herkes |
| `docs/guide/BASLANGIC-REHBERI.md` | Yeni başlayanlar için adım adım rehber (Türkçe) | Çıraklar |
| `docs/guide/DOSYA-REHBERI.md` | Bu dosya | Çıraklar |
| `docs/guide/TEST-RAPORU.md` | Son kontrolün sonuçları: neler çalışıyor, hız ve erişilebilirlik puanları, hedefler | Herkes |
| `docs/guide/GOREV-H23-FAZ2-ALTYAPI.md` | 2. faz için sunucu ihtiyaçları ve verilmesi gereken kararlar (K1–K10) | R1 |
| `docs/project/ROADMAP.md` | Haftalara göre iş planı | Herkes |
| `docs/project/RESEARCH-SCHOOL-AND-TEAM.md` | Okul ve takım hakkında kaynaklı bilgiler; başka bir "Turan" takımıyla isim karışıklığı uyarısı | R4, Claude |
| `docs/project/HUMAN-TASKS.md` | Sadece insanların yapabileceği işlerin listesi (H0–H48). Bir iş bitince işaretlenir | Herkes |
| `docs/project/GEREKEN-GORSELLER.md` | Siteye gereken bütün fotoğraf, video ve logoların listesi | R3, R4 |
| `docs/project/GEREKEN-METINLER.md` | Siteye gereken bütün metinlerin listesi (Türkçe + İngilizce) | R4 |
| `docs/system/ARCHITECTURE.md` | Sistemin teknik tasarımı ve yapılan her değişikliğin kaydı | R1, R2 |
| `docs/system/REPO-MAP.md` | Bu rehberin teknik sürümü | R1, R2 |
| `docs/system/CONVENTIONS.md` | Dosya ve klasörlere nasıl isim verileceği | Herkes |
| `docs/design/PRODUCT.md` | Site kimin için, ne amaçla yapılıyor | R3, R4 |
| `docs/design/DESIGN.md` | Tasarım kuralları: renkler, yazı tipleri, yasaklar | R3 |
| `docs/design/HUMAN-DESIGN-PRINCIPLES.md` | Araştırmaya göre iyi tasarımı ne iyi yapar; doğrulanamayan iddialar ayrı listede | R3, Claude |
| `docs/design/AI-PATTERNS-TO-AVOID.md` | Siteyi "yapay zeka yapmış" gibi gösteren özellikler ve onların yerine ne yaptığımız | R3, Claude |
| `docs/design/DESIGN-REFERENCES.md` | İlham alınan sitelerden çıkarılan özellikler (isimsiz) | R3 |
| `docs/ai/SKILLS.md` | Claude'un kullandığı yapay zekâ araçları | R1 |
| `docs/ai/MODEL-HANDOFF.md` | Yeni bir yapay zekâ modeli ya da yazılımcı için devir notu: sitenin durumu, nasıl çalıştığı, kararlar, açık işler | R1, R2 |
| `docs/ai/audit-2026-12-29/` | 29 Aralık 2026'daki büyük kontrolün sonuçları. Önce `README.md` okunur; diğerleri: `CODE.md` (kod), `DESIGN.md` (tasarım), `COPY.md` (metinler), `DOCS.md` (belgeler), `INFRASTRUCTURE.md` (altyapı), `SOURCES.md` (kaynaklar) | R1, R2 |
| `docs/archive/HANDOFF.md` | İlk planlama konuşması. Eski kayıt, değiştirilmez | Merak eden |
| `docs/archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md` | Biten H0 görevinin rehberi (alan adı doğrulama). TXT kaydı silinmemeli | R1 |
| `docs/archive/DNS-VE-YAYIN-REHBERI.md` | Biten yayın görevlerinin (H1–H5) rehberi. Yayın bozulursa hata tablosuna bakılır | R1 |

## `content/`: sitenin içeriği 🟢

Burası **en çok düzenleyeceğin yer**. Her klasörde bir `index.json` dosyası var. Dosyanın içi `[ ]` ile başlayıp biten bir liste; her `{ }` bir kayıt. Dördünün de örneği ve alanların açıklaması [`README.md`](../../README.md)'de.

| Dosya | Sitede nerede görünür? | Not |
|---|---|---|
| `content/projects/index.json` | Projeler sayfası ve her projenin kendi sayfası; `"featured": true` yazılanlar ana sayfada da | Fotoğrafı önce yükle |
| `content/team/index.json` | Ekip sayfası; departman kaptanları ana sayfada da | **E-posta ya da telefon yazma.** Kişinin iznini al |
| `content/history/index.json` | Geçmiş sayfası | Her olaya `source` (kaynak) yaz |
| `content/sponsors/index.json` | Sponsorlar sayfası ve ana sayfa | Sponsorun logo izni olmalı |
| `content/README.md` | İçerik kuralları | |

Bir yazım hatası yaparsan `npm run validate:content` sana hangi kaydın hangi alanının yanlış olduğunu söyler.

## `frontend/`: web sitesi

### Ayar dosyaları 🔴

| Dosya | Ne? |
|---|---|
| `frontend/package.json` | Sitenin kullandığı kütüphaneler ve komutlar |
| `frontend/vite.config.ts` | Siteyi derleyen aracın (Vite) ayarları |
| `frontend/tsconfig*.json` | TypeScript'in ne kadar sıkı kontrol yapacağı |
| `frontend/.env.example`, `.env.production` | Sitenin çalışma modu: veri nereden gelsin, üye paneli açık mı. Gizli bilgi içermez |
| `frontend/index.html` | Tarayıcının açtığı ilk sayfa iskeleti. Sitenin geri kalanı bunun içine yüklenir |

### `frontend/public/`: olduğu gibi yayınlanan dosyalar 🟢

Bu klasöre koyduğun her dosya sitede aynı adla görünür. İsim kuralları: [`docs/system/CONVENTIONS.md`](../system/CONVENTIONS.md) § 5. Dosyaların en fazla kaç KB olabileceği [`README.md`](../../README.md)'de yazar; büyük dosyada kontrol kırmızı olur.

| Klasör / dosya | Ne konur? |
|---|---|
| `brand/` | Logo dosyaları: `turan-dark.svg` (açık tema için siyah), `turan-light.svg` (koyu tema için beyaz) |
| `media/hero/` | Ana sayfanın en üstündeki video ve kapak resmi. Toplam 2 MB'ı geçemez, geçerse CI kırmızı olur |
| `images/projects/` | Proje fotoğrafları |
| `images/team/` | Ekip fotoğrafları (tek kişi) |
| `images/club/` | Atölye ve toplu ekip fotoğrafları |
| `images/history/` | Geçmiş fotoğrafları |
| `images/sponsors/` | Sponsor logoları |
| `og/home.jpg` | Site bağlantısı WhatsApp'ta ya da sosyal medyada paylaşılınca görünen resim |
| `CNAME` 🔴 | Sitenin adresi (`preview.turanteam.tr`). `app/links.ts` içindeki adresle aynı olmalı, yoksa kontrol kırmızı olur |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Tarayıcı sekmesindeki ve iPhone ana ekranındaki küçük simge |
| `turanicon.svg`, `turkishflag.svg` | Kulüp simgesi ve bayrak. Sitede henüz kullanılmıyor |

### `frontend/src/`: sitenin kodu 🟡

Her kod dosyasının ilk satırında ne işe yaradığını anlatan bir açıklama var.

| Klasör / dosya | Basitçe ne? |
|---|---|
| `main.tsx` | Sitenin "aç" düğmesi: tarayıcı ilk bunu çalıştırır. Hazır gelen HTML'i canlandırır |
| `entry-server.tsx` | Sadece derleme sırasında çalışır: her sayfanın hazır HTML'ini üretir. Hangi sayfaların hazırlanacağı da burada yazar. Tarayıcıya gitmez |
| `app/` | Sitenin iskeleti |
| `app/router.tsx` | Hangi adreste hangi sayfanın açılacağı. Yeni sayfa eklerken buraya bir satır eklenir |
| `app/Layout.tsx` | Her sayfada görünen üst menü ve alt bilgi |
| `app/paths.ts` | Türkçe/İngilizce adresleri hazırlayan yardımcılar |
| `app/links.ts` | Sitenin kendi adresi ile Instagram, Git ve Planka adresleri |
| `app/RouteError.tsx` | Bir sayfa açılamazsa görünen mesaj ve "Sayfayı yenile" düğmesi |
| `app/App.tsx` | Her şeyi birbirine bağlayan ana parça |
| `pages/` | Her sayfa için bir dosya: `Home` (ana sayfa), `Projects` (projeler), `ProjectDetail` (tek proje), `Team` (ekip), `History` (geçmiş), `Sponsors` (sponsorlar), `NotFound` (sayfa bulunamadı) |
| `components/` | Küçük parçalar: `ArrowText` (oklu bağlantı yazısı), `Container` (sayfa genişliği), `LangToggle` (dil düğmesi), `Logo`, `MarginLinks` ve `SectionIndex` (geniş ekranda kenarlardaki listeler), `Person` (bir üye: fotoğraf, ad, görev), `QueryState` ("yükleniyor" ve hata mesajları), `Slot` ("Fotoğraf yakında" kutusu), `Specs` (projenin özellikleri), `SponsorLogo` (sponsor logosu ve adı), `ThemeToggle` (açık/koyu tema düğmesi) |
| `lib/data/` | İçeriği `content/` klasöründen (ileride sunucudan) alan kod. Departmanların sırası `departments.ts` içinde |
| `lib/i18n/` | Türkçe/İngilizce çeviri sistemi |
| `lib/i18n/locales/tr/` 🟢 | **Sitedeki bütün Türkçe yazılar.** Her sayfanın kendi dosyası var: `home.json` (ana sayfa), `projects.json`, `team.json`, `history.json`, `sponsors.json`. Menü, sayfanın alt kısmı ve ortak sözler `common.json` içinde |
| `lib/i18n/locales/en/` 🟢 | Aynı yazıların İngilizcesi, dosya adları aynı. Birini değiştirirsen diğerini de değiştir |
| `lib/seo/` | Google gibi arama motorlarının sayfayı doğru anlaması ve bağlantı paylaşılınca doğru başlık ve resmin çıkması için bilgiler |
| `lib/reloadOnce.ts`, `lib/useScrollSpy.ts`, `lib/useShownAfter.ts` | Küçük yardımcılar: site güncellenince eski sayfayı bir kez yeniler, okunan bölümü işaretler, kenar listelerini ne zaman göstereceğini bilir |
| `styles/tokens.css` 🟡 | **Sitenin bütün renkleri, yazı tipleri ve boşlukları.** Görünüm buradan değişir |
| `styles/global.css` | Bütün sayfalara uygulanan temel görünüm |
| `styles/reset.css` | Tarayıcıların farklı varsayılan ayarlarını eşitler |
| `*.module.css` | Sadece yanındaki bileşene ait görünüm ayarları |
| `vite-env.d.ts`, `i18next.d.ts` | TypeScript için açıklamalar: ayarların ve yazı dosyalarının adları |

## `packages/shared/`: içerik kuralları 🔴

`content/` içindeki JSON dosyalarının nasıl yazılması gerektiğini tanımlar. Bir alan eklemek ya da çıkarmak gerekiyorsa R2'ye söyle.

| Dosya | Hangi içeriğin kuralları? |
|---|---|
| `src/projects.ts` | Projeler |
| `src/team.ts` | Ekip üyeleri |
| `src/history.ts` | Geçmiş olayları |
| `src/sponsors.ts` | Sponsorlar |
| `src/common.ts` | Ortak parçalar (slug, adres, dosya yolu) |
| `src/index.ts` | Hepsini tek yerden dışarı verir |

## `scripts/`: kontrol programları 🔴

| Dosya | Ne yapar? | Komut |
|---|---|---|
| `validate-content.ts` | `content/` içindeki JSON'ları kurallara göre kontrol eder: yanlış alan adı, iki kez kullanılan kısa isim, eksik dosya, eksik çeviri | `npm run validate:content` |
| `check-budgets.ts` | Fotoğrafların, logoların ve ana sayfa videosunun çok büyük olmadığını kontrol eder | `npm run check:budgets` |
| `generate-sitemap.ts` | Arama motorları için site haritası (`sitemap.xml`) üretir. Derlemeden sonra kendiliğinden çalışır | (otomatik) |
| `prerender.ts` | Her sayfanın hazır HTML'ini üretir; böylece telefonda yazılar JavaScript beklemeden görünür. Derlemeden sonra kendiliğinden çalışır | (otomatik) |
| `check-dist.ts` | Hazır siteyi yayından önce kontrol eder: adresler, bağlantılar, resimler, başlıklar, tasarım yasakları, dosya boyutları | `npm run check:dist` |
| `check-browser.ts` | Hazır siteyi bilgisayarındaki Chrome ya da Firefox'ta açar ve bir ziyaretçi gibi dener: erişilebilirlik, düzen, menü, dil, tema, klavye | `npm run check:browser` |
| `tsconfig.json` | Bu programların TypeScript ayarları | (ayar dosyası) |

## Bilgisayarında olan ama GitHub'a gitmeyen şeyler

| Klasör | Ne? |
|---|---|
| `node_modules/` | `npm install` ile inen kütüphaneler. Çok büyüktür, silinse de `npm install` ile geri gelir |
| `frontend/dist/` | `npm run build` sonucu çıkan hazır site |
| `frontend/dist-ssr/` | Hazır HTML üretmek için derleme sırasında oluşan geçici dosyalar |
| `.lighthouseci/` | Hız testi raporları |
| `.cache/` | `npm run check:browser` komutunun geçici dosyaları ve ekran görüntüleri |
| `INSPIRATION.md` | İlham sitelerinin listesi. Gizli tutulur, **asla GitHub'a gönderilmez** |
| `docs/guide/roller/` | Rollerin görev notları. Yalnızca bilgisayarda durur |
| `*.pdf` | Kulübün iç belgeleri. **Asla GitHub'a gönderilmez** |
