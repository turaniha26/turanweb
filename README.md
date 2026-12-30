# ✈️ Turan Havacılık ve Bilişim Kulübü Web Sitesi

**Hacı Şöhret Demiröz Fen Lisesi, Turan Havacılık ve Bilişim Kulübü.** Web sitemizin bütün dosyaları burada.

🌐 Önizleme adresi: [preview.turanteam.tr](https://preview.turanteam.tr) (yayında) · 🏠 Asıl adres: `turanteam.tr` (2. fazda) · 📸 İçerik kaynağı: Instagram `turan.havacilik`

> 👋 **Yazılım bilmiyor musun? Sorun değil.** Aşağıdaki tablodan yapmak istediğin işi bul ve 🔗 bağlantıya tıkla. Bilgisayarına hiçbir şey kurman gerekmez; her şey GitHub sitesinden yapılabilir.
>
> 📘 Her şeyi baştan öğrenmek istersen: [Başlangıç Rehberi](docs/guide/BASLANGIC-REHBERI.md)

---

## 🧭 Ne yapmak istiyorsun?

Bağlantılar doğrudan doğru klasöre, doğru dala (`main`) açılır. Önce GitHub'a giriş yapmış ve repoya yazma izni almış olman gerekir (izni R1 verir).

| | Yapmak istediğim | 🔗 Tıkla | Sonra |
|---|---|---|---|
| 📷 | **Proje fotoğrafı** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/images/projects) | Dosyaları sürükle bırak → **Commit changes** |
| 👤 | **Ekip fotoğrafı** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/images/team) | ⚠️ Önce kişinin (ve velisinin) iznini al |
| 📸 | **Atölye ya da toplu ekip fotoğrafı** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/images/club) | ⚠️ Fotoğraftaki herkesin (ve velisinin) iznini al. Yükledikten sonra R1 ya da R2'ye haber ver: sayfaya onlar yerleştirir |
| 🗓️ | **Geçmiş / etkinlik fotoğrafı** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/images/history) | Sürükle bırak → **Commit changes** |
| 🎬 | **Ana sayfa videosu** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/media/hero) | Toplam 2 MB'ı geçmesin |
| 🎨 | **Logo** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/brand) | `turan-dark.svg` (açık tema için siyah logo), `turan-light.svg` (koyu tema için beyaz logo). Adları aynen kalmalı |
| 🤝 | **Sponsor logosu** yüklemek | [Yükle](https://github.com/turaniha26/turanweb/upload/main/frontend/public/images/sponsors) | ⚠️ Sponsorun yazılı izni olmalı |
| ✏️ | **Proje bilgisi** eklemek / düzeltmek | [Düzenle](https://github.com/turaniha26/turanweb/edit/main/content/projects/index.json) | Fotoğrafı önce yükle, sonra aşağıdaki örneği kopyala → **Commit changes** |
| ✏️ | **Ekip üyesi** eklemek | [Düzenle](https://github.com/turaniha26/turanweb/edit/main/content/team/index.json) | ❌ E-posta ya da telefon yazma. Departman: `mechanical` (mekanik), `electronics` (elektrik-elektronik), `software` (yazılım), `design` (tasarım), `pr`. Mezun ise `"active": false` ve `"graduationYear": 2025`. Örnek aşağıda |
| ✏️ | **Geçmiş / başarı** eklemek | [Düzenle](https://github.com/turaniha26/turanweb/edit/main/content/history/index.json) | Kaynağını (`source`) mutlaka yaz |
| ✏️ | **Sponsor** eklemek | [Düzenle](https://github.com/turaniha26/turanweb/edit/main/content/sponsors/index.json) | Logoyu önce yükle. Örnek aşağıda |
| 💬 | **Sitedeki Türkçe yazıları** değiştirmek | [Dosyayı seç](https://github.com/turaniha26/turanweb/tree/main/frontend/src/lib/i18n/locales/tr) | Her sayfanın kendi dosyası var: `home.json` (ana sayfa), `projects.json`, `team.json`, `history.json`, `sponsors.json`; menü ve sayfanın alt kısmı `common.json`. Dosyayı aç → ✏️ kaleme bas → sadece `"..."` içindeki yazıyı değiştir, `:` işaretinden önceki kelimeye dokunma |
| 💬 | **Sitedeki İngilizce yazıları** değiştirmek | [Dosyayı seç](https://github.com/turaniha26/turanweb/tree/main/frontend/src/lib/i18n/locales/en) | Dosya adları aynı. Türkçesini de değiştirdiysen bunu da değiştir |
| 🖌️ | **Tasarım kaynak dosyası** (Illustrator) saklamak | [Yükle](https://github.com/turaniha26/turanweb/upload/main/design) | Sitede yayınlanmaz, sadece saklanır |
| 🌐 | Yayın ve alan adı ayarları nasıl yapılmıştı? (tamamlandı) | [DNS ve Yayın](docs/archive/DNS-VE-YAYIN-REHBERI.md) · [Alan adı doğrulama](docs/archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md) | Yayın bozulursa hata tablolarına bak |
| 👥 | **Kim neden sorumlu?** | [Roller](docs/project/HUMAN-TASKS.md) | R1 Özgür Kağan Üstün · R2 Muhammet Slek · R3 Şevval Yıldız · R4 Feryal Ceylin Erten |
| ✅ | **Yaptığım değişiklik sorunsuz mu?** | [Kontrollere bak](https://github.com/turaniha26/turanweb/actions?query=branch%3Amain) | En üstteki **Check and publish** satırına bak: 🟡 sarıysa birkaç dakika bekle, 🟢 yeşilse site güncellendi, 🔴 kırmızıysa eski site yayında kaldı, sor |
| 📋 | **Sırada ne iş var?** | [Görev listesi](docs/project/HUMAN-TASKS.md) | En üstteki 🔴 işler en acil olanlar |
| 📊 | **Site testlerden nasıl geçti?** | [Test raporu](docs/guide/TEST-RAPORU.md) | Raporun tarihine bak; bugünkü durumu yukarıdaki ✅ satırı gösterir |
| 🗂️ | **Bu dosya ne işe yarıyor?** | [Dosya rehberi](docs/guide/DOSYA-REHBERI.md) | Her dosya için 🟢🟡🔴 dokunma seviyesi |

🎥 **Uzun uçuş videoları** buraya yüklenmez: kulübün YouTube kanalına yükle, linki projenin bilgisine ekle (`links` → `youtube`). Projenin sayfasında bağlantı olarak görünür.

---

## 🗺️ Repo'nun haritası

Renkler, o klasörde ne kadar rahat çalışabileceğini gösterir: 🟢 rahatça ekle/düzenle · 🟡 bilerek düzenle · 🔴 sorumlusuna sor

```
turanweb/
│
├── 🟢 content/                  ← 📝 SİTENİN İÇERİĞİ (yazılar, bilgiler)
│   ├── projects/index.json         ✈️  Projeler ve uçaklar
│   ├── team/index.json             👤 Ekip üyeleri
│   ├── history/index.json          🗓️  Geçmiş ve başarılar
│   └── sponsors/index.json         🤝 Sponsorlar
│
├── 🟡 frontend/                 ← 🌐 WEB SİTESİNİN KENDİSİ
│   ├── 🟢 public/                  🖼️  SİTEDE GÖRÜNEN DOSYALAR
│   │   ├── images/projects/            📷 Proje fotoğrafları
│   │   ├── images/team/                👤 Ekip fotoğrafları (kişiler)
│   │   ├── images/club/                📸 Atölye ve toplu ekip fotoğrafları
│   │   ├── images/history/             🗓️  Etkinlik fotoğrafları
│   │   ├── media/hero/                 🎬 Ana sayfa videosu
│   │   ├── brand/                      🎨 Logo
│   │   └── images/sponsors/            🤝 Sponsor logoları
│   └── 🔴 src/                     ⚙️  Sitenin kodu
│       └── 🟢 lib/i18n/locales/        💬 Sitedeki yazılar (tr/ ve en/, her sayfaya bir dosya)
│
├── 🟢 design/                   ← 🖌️  Tasarım kaynakları (yayınlanmaz)
├── 🟡 docs/                     ← 📚 BÜTÜN BELGELER VE REHBERLER
│   ├── guide/                      📘 Türkçe rehberler + açık görevlerin rehberleri
│   ├── project/                    📋 Plan ve görev listesi
│   ├── design/                     🎨 Tasarım kuralları
│   ├── system/                     🏗️  Teknik mimari
│   ├── ai/                         🤖 Yapay zekâ araçları, devir notu, denetim raporu
│   └── archive/                    🗄️  Biten görevlerin rehberleri, eski kayıtlar
│
├── 🔴 packages/shared/          ← 📐 İçerik kuralları (yanlış yazımı yakalar)
├── 🔴 scripts/                  ← 🔧 Otomatik kontrol programları
├── 🔴 backend/                  ← 🖥️  Üye paneli sunucusu (2. faz, şimdilik boş)
└── 🔴 .github/                  ← 🤖 GitHub'ın otomatik kontrolleri ve yayın
```

---

## 📝 İçerik nasıl yazılır? (kopyala, değiştir, yapıştır)

İçerik dosyaları `[` ile başlar, `]` ile biter. Her kayıt `{ }` arasındadır. **Kayıtların arasına virgül koy**, sonuncudan sonra koyma. Dosyada zaten kayıt varsa örneğin sadece `{ }` kısmını ekle, eskileri silme.

✈️ **Proje örneği** (`content/projects/index.json`):

```json
[
  {
    "slug": "turan-1",
    "titleTr": "TURAN-1",
    "titleEn": "TURAN-1",
    "summaryTr": "Kısa açıklama.",
    "summaryEn": "Short description.",
    "year": 2026,
    "status": "prototype",
    "specs": [
      { "labelTr": "Gövde", "labelEn": "Airframe", "valueTr": "Ahşap", "valueEn": "Wood" }
    ],
    "links": { "youtube": "https://youtu.be/..." },
    "coverImage": "/images/projects/turan-1.avif",
    "coverAltTr": "Beyaz uçak, atölye masasının üzerinde",
    "coverAltEn": "White aeroplane on a workshop table",
    "featured": true,
    "sort": 1
  }
]
```

👤 **Ekip üyesi örneği** (`content/team/index.json`):

```json
[
  {
    "slug": "ad-soyad",
    "name": "Ad Soyad",
    "roleTr": "Departman kaptanı",
    "roleEn": "Department captain",
    "department": "electronics",
    "lead": true,
    "photoUrl": "/images/team/ad-soyad.avif",
    "sort": 1
  }
]
```

🗓️ **Geçmiş örneği** (`content/history/index.json`):

```json
[
  {
    "id": "2021-club-founded",
    "date": "2021",
    "titleTr": "Kulübümüz kuruldu",
    "titleEn": "Our club was founded",
    "source": "Kulübün kendi beyanı"
  }
]
```

🤝 **Sponsor örneği** (`content/sponsors/index.json`):

```json
[
  {
    "id": "firma-adi",
    "name": "Firma Adı",
    "logoUrl": "/images/sponsors/firma-adi.svg",
    "logoGround": "light",
    "url": "https://example.com",
    "tier": "supporter",
    "sort": 1
  }
]
```

| Alan | Ne yazılır? |
|---|---|
| `slug` / `id` | Kısa isim: küçük harf, Türkçe karakter yok, boşluk yerine `-` (örnek: `turan-1`, `ayse-yilmaz`). Her kayıtta farklı olmalı |
| `…Tr` ve `…En` | Aynı yazının Türkçesi ve İngilizcesi. Birini yazdıysan öbürünü de yaz |
| `bodyTr`, `bodyEn` | Projenin ya da olayın uzun metni. Yoksa hiç yazma |
| `year`, `status` | Bilmiyorsan hiç yazma. `status` sadece şunlardan biri olur: `concept` (sitede "Planlanan" görünür), `prototype` ("Prototip"), `flight-tested` ("Uçuş testi yapıldı") |
| `specs` | Projenin özellikleri, her satır bir özellik. `label` özelliğin adı (Gövde), `value` değeri (Ahşap). Kesin bilmediğin özelliği ekleme |
| `links` | Projenin bağlantıları: `youtube`, `github`, `pdf`. Adres `https://` ile başlar |
| `coverImage`, `photoUrl`, `imageUrl`, `logoUrl` | Yüklediğin dosyanın yolu, başında `/images/...` ile: `/images/projects/turan-1.avif`. Dosya yüklü değilse kontrol kırmızı olur |
| `coverAltTr`, `coverAltEn` (proje) · `imageAltTr`, `imageAltEn` (geçmiş) | Fotoğrafta ne göründüğü. Fotoğrafı göremeyen ziyaretçiler bunu dinler. `coverImage` ya da `imageUrl` yazdıysan zorunlu |
| `featured` | `true` yazarsan proje ana sayfada da görünür. Fotoğrafı olmalı |
| `department`, `lead` | Departman yukarıdaki tabloda. Departman kaptanına `"lead": true` yaz; ana sayfada da görünür. Danışman öğretmen, takım kaptanı ve koordinatörler için `department` yazma: "Yönetim" bölümünde görünürler |
| `date` | Günü biliyorsan `2026-09-15`, sadece ayı biliyorsan `2026-09`, sadece yılı biliyorsan `2026`. Bilmediğin günü uydurma |
| `source` | Bilginin kaynağı: Instagram gönderisi, yarışma sonuç listesi, vb. İnternet adresi yazarsan sitede "Kaynak" bağlantısı olur |
| `logoGround` | Logonun arkasındaki renk: beyaz logo için `dark` (koyu), diğerleri için `light` (açık) |
| `tier` | Sponsorun düzeyi: `platinum`, `gold`, `silver` ya da `supporter`. Yazmak zorunlu ama sitede görünmez |
| `sort` | Sıra: küçük sayı önce gelir. Geçmişte sırayı tarih belirler |
| `published` | `false` yazarsan proje sitede görünmez |

📷 **Fotoğraf adları** içerikteki kısa isimle aynı olsun: projesi `turan-1` ise fotoğrafı `turan-1.avif`. Ayrıntılar: [Adlandırma kuralları](docs/system/CONVENTIONS.md).

| Dosya türü | Biçim | En fazla |
|---|---|---|
| 📷 Proje, geçmiş, atölye ve toplu ekip fotoğrafı | `.avif` ya da `.webp`, en fazla 2000 px genişlik. Proje fotoğrafı 4:3 olsun, yoksa kenarları kesilir | 400 kB |
| 👤 Ekip fotoğrafı (tek kişi) | Üye: kare, 800×800. Yönetim ve departman kaptanı: dikey, 800×1000. `.avif` ya da `.webp` | 150 kB |
| 🤝 Sponsor logosu | `.svg` (yoksa arka planı şeffaf `.png`) | 150 kB |
| 🎬 Ana sayfa videosu | `hero.webm` + `hero.mp4` + `hero-poster.avif`, sessiz, döngülü | **Toplam 2 MB** |

Bir yazım hatası yaparsan 🤖 GitHub'ın otomatik kontrolü kırmızı olur ve [Actions](https://github.com/turaniha26/turanweb/actions) sayfasında **hangi alanın** yanlış olduğunu yazar: kırmızı satıra, sonra `check` yazısına tıkla. Orada dosyanın adı, kayıt ve alan yazar; `[0]` ilk kayıt, `[1]` ikinci kayıttır. "JSON okunamadı" yazıyorsa bir virgül, tırnak ya da parantez eksik veya fazladır.

---

## 🚫 Asla yapma

| | |
|---|---|
| ⚠️ | `main` dalına yüklenen her şey birkaç dakika içinde siteye çıkar. Yüklemeden önce bir kez daha kontrol et; GitHub'daki kontrol kırmızı olursa site güncellenmez |
| ❌ | E-posta, telefon, şifre ya da token yazma. **Bu repo herkese açık** |
| ❌ | Sayı, başarı, alıntı ya da kişi uydurma. Her bilginin bir kaynağı olsun |
| ❌ | İzinsiz fotoğraf yükleme (öğrenciler reşit değil, veli izni gerekir) |
| ❌ | 🔴 işaretli klasörlerdeki dosyaları silme ya da değiştirme |

❓ **Takıldın mı?** Sor. Soru sormak, bir şeyi bozmaktan iyidir.

---

## 👩‍💻 Geliştiriciler için

<details>
<summary>Kurulum, komutlar ve teknik belgeler (tıkla)</summary>

```bash
nvm use            # Node 24 (gerekli)
npm install
npm run dev        # http://localhost:5173
npm run check      # lint + typecheck + content + media sizes + build (+ prerender + sitemap) + finished pages
npm run check:browser   # after a build: every page in your Chrome or Firefox, about 1 minute
```

| Path | What |
|---|---|
| `frontend/` | Vite + React + TypeScript site |
| `packages/shared/` | Zod schemas: the data contract |
| `content/` | Real content (JSON), validated in CI |
| `scripts/` | Checks (content, media sizes, finished build, browser), prerender, sitemap |
| `backend/` | Phase 2 API (Express + Prisma) |
| `docs/` | All documentation; index in [`docs/README.md`](docs/README.md) |

| Document | For |
|---|---|
| [`docs/system/ARCHITECTURE.md`](docs/system/ARCHITECTURE.md) | Binding decisions, implementation log |
| [`docs/project/ROADMAP.md`](docs/project/ROADMAP.md) | Plan and priority order |
| [`docs/system/REPO-MAP.md`](docs/system/REPO-MAP.md) | Every file and what it affects |
| [`docs/system/CONVENTIONS.md`](docs/system/CONVENTIONS.md) | Naming and layout rules |
| [`docs/design/DESIGN.md`](docs/design/DESIGN.md) | Design system |
| [`CLAUDE.md`](CLAUDE.md) | Rules for Claude |
| [`AGENTS.md`](AGENTS.md) | Rules for every other AI tool. State and open tasks: [`docs/ai/MODEL-HANDOFF.md`](docs/ai/MODEL-HANDOFF.md) |
| [`SiteRevampadditions.md`](SiteRevampadditions.md) | Everything the branch `SiteRevamp` changes, in Turkish |

Work on `main`. GitHub checks every push (`.github/workflows/ci.yml`) and publishes it only when all checks are green. Run `npm run check` before every commit, and `npm run check:browser` after a change to layout, navigation or behaviour.

The build prerenders every public page (22 with the project pages, TR + EN) and `404.html` to static HTML (`scripts/prerender.ts`), and the browser hydrates it. After a build, look at it with `npm run preview -w frontend` using trailing-slash URLs (`/team/`): `vite preview` serves `/team` with the home HTML, while GitHub Pages redirects it to `/team/`.

</details>
