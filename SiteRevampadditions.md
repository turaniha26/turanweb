# SiteRevamp: bütün değişiklikler

Bu dosya, `SiteRevamp` dalında `main` dalına göre nelerin değiştiğini anlatır. Karşılaştırma noktası: `main`, `bb18ab4` (29 Aralık 2026).

- **Nereden çıktı:** 29–30 Aralık 2026'da bütün dosyalar, sayfalar ve belgeler tarandı. 268 bulgu çıktı: 242'si düzeltildi, 6'sı açık, 16'sı kulübün kararını ya da içeriğini bekliyor, 4'ü bilerek bırakıldı.
- **Tek tek bulgular ve kaynaklar:** [`docs/ai/audit-2026-12-29/`](docs/ai/audit-2026-12-29/README.md). Parantez içindeki kodlar (CODE-01 gibi) oradaki numaralardır.
- **Yayın durumu:** Görünüşe bakabilmek için bu dal da https://preview.turanteam.tr adresinde yayımlanır (30 Aralık 2026). `main` dalına yapılan her push eski sürümü geri getirir. Birleştirdikten sonra `ci.yml` içindeki `SiteRevamp` satırları silinmeli.

---

## 1. Ziyaretçinin göreceği değişiklikler

### Ana sayfa
- Tanıtım yazısı artık videonun üstünde değil, altındaki kendi bandında. Video gelince de okunur kalır (DES-39).
- Hava araçları içerik dosyasından gelir. Satırın tamamına tıklanır ve proje sayfası açılır (CODE-25, DES-40).
- "Tüm projeler" bağlantısı ve departmanlardan Ekip sayfasına giden bağlantılar eklendi (DES-42).
- Departman kaptanları, içerik dosyasına girilince kendiliğinden görünür (CODE-29).
- Yan boşluklardaki listeler yalnız sığdıkları ekranlarda (1680 px ve üstü) görünür, artık kesilmez (DES-03).
- Bölüm çizgileri, başlık boşlukları ve giriş yazıları sayfalar arasında aynı (DES-19, DES-43).

### Projeler
- Sıralama ana sayfadakiyle aynı: Canan, Cenan, Bartu, sonra diğerleri (J5).
- Her projenin sayfası özellik tablosunu, durumunu ("Planlanan" gibi), varsa yılını ve bağlantılarını gösterir. Sonunda sıradaki projeye bağlantı var (DES-36, DES-41).
- Fotoğrafı olmayan projede boş gri kutu yerine kısa bir yazı durur (DES-06).
- Fotoğraflara açıklama eklendi; yüklenirken yazı yerinden oynamaz (DES-32).

### Ekip
- Gerçek üyeler, kaptanlar, yönetim ve mezunlar içerik dosyasına girilince doğru yerde görünür (CODE-27, CODE-28). Örnek kişilerle denendi.
- Numaralı sahte üye kutuları kalktı, yerlerinde boş çerçeveler var (COPY-08).
- Departman şeridi her genişlikte tek satır ve doğru bölümü işaretler (DES-04, CODE-21).
- Tabletlerde departman fotoğrafı ekranı kaplamaz (DES-37).

### Geçmiş
- Olaylar tarih, metin, fotoğraf ve kaynakla görünür. Tarih yalnız ay ya da yıl olabilir (CODE-30, CODE-31).

### Sponsorlar
- Logolar, çizildikleri zemine uygun bir plakanın üstünde durur; iki temada da okunur (DES-01).
- Şeride gerçekten beş logo sığar (CODE-38). Destek olmak isteyenler için Instagram bağlantısı eklendi (DES-07).

### Bütün sayfalar
- Yeni açılan sayfa en baştan başlar, "geri" eski yere döner (CODE-12).
- Dil değişince iki dil karışmaz (CODE-14). Büyük harfli, `index.html` ile biten ve çift eğik çizgili adresler de doğru sayfayı açar (CODE-05, CODE-06).
- "Sayfa bulunamadı" ve "Sayfa açılamadı" için düzgün sayfalar var (CODE-08, CODE-18).
- Oklar çizim oldu, her cihazda aynı görünür (DES-45).
- Sohbet uygulamalarında paylaşılınca çıkacak resim, site simgesi ve Apple simgesi eklendi (DES-08, DES-09).
- Tarayıcı çubuğunun ve kaydırma çubuklarının rengi temaya uyar (DES-10, CODE-15). Kâğıda baskı açık renklerle yapılır (DES-51).

### Metinler
- Kanıtı olmayan ifadeler ve ekip içi çalışma notları kaldırıldı (COPY-01, COPY-03, COPY-06, COPY-07).
- Türkçe ve İngilizce metinler aynı şeyi söyler; yazım ve terimler tek biçime getirildi. Sayfa başlıkları kulübün tam adını taşır.

### Erişilebilirlik
- Klavye odağı yeni sayfaya geçer ve odak çerçeveleri kesilmez (CODE-13, DES-28, DES-29).
- Düğme ve bağlantıların dokunma alanı büyütüldü (DES-21–DES-24). Ekran okuyucular için adlar düzeltildi (DES-20, DES-27).
- Satır uzunlukları rahat okunacak kadar kısaltıldı (DES-17).

---

## 2. Arama motorları ve yayın dosyaları

- 10 yerine 22 sayfa hazır HTML olarak üretilir. Proje sayfaları doğrudan açılınca artık 404 vermez (CODE-01).
- Bütün adresler `/` ile biter; menü, site haritası ve dil bağlantıları aynı adresi gösterir (CODE-02, CODE-03).
- Her projenin kendi açıklaması var (CODE-07).
- Dosya adları yalnız kod değişince değişir, ziyaretçi her yayında her şeyi yeniden indirmez (CODE-20).
- Bize ait yorumlar ve iç derleme dosyası yayımlanmaz (INF-19).

---

## 3. Altyapı ve kontroller

- **Tek iş akışı:** `ci.yml` ("Check and publish"). Kontrollerden biri kırmızıysa yayın yapılmaz. `deploy-pages.yml` kaldırıldı (INF-01).
- **`npm run check`:** Bütün repoyu ve en sonda bitmiş sayfaları (`check:dist`) denetler.
- **`npm run check:browser`:** Yeni. Kurulu Chrome ya da Firefox'ta 43 ziyaretçi testi ve erişilebilirlik kontrolü yapar.
- **İçerik kontrolü:** Yanlış yazılmış alanı, tekrarı, eksik dosyayı ve eksik çeviriyi bulur; mesajları Türkçe (CODE-36).
- **Boyut sınırları:** Fotoğraf, logo, JavaScript ve CSS için var (CODE-37, INF-07).
- **GitHub Actions:** Sürümler yenilendi ve sabitlendi, izinler daraltıldı. Dependabot haftada bir güncelleme önerir (INF-09–INF-13).
- **Lighthouse:** Artık "bulunamadı" sayfasını değil, dört gerçek sayfayı ölçer (INF-02).
- **Yeni geliştirme paketleri:** `puppeteer-core` ve `axe-core`. Yalnız testlerde kullanılır, siteye girmez.

---

## 4. İçerik girenler için

- **Projeler, yeni alanlar:** `specs`, `coverAltTr`, `coverAltEn`, `featured`.
- **Geçmiş, yeni alanlar:** `imageAltTr`, `imageAltEn`.
- **Sponsorlar, yeni alan:** `logoGround`.
- **Sayfa yazıları:** `frontend/src/lib/i18n/locales/` içinde, her sayfa ve dil için bir dosya.
- **Yeni klasör:** `frontend/public/images/club/`, atölye ve toplu ekip fotoğrafları için (en fazla 400 KB).
- **Fotoğraf adları proje adı oldu:** `high-wing` → `bartu`, `fixed-wing` → `canan`, `quadcopter` → `cenan`.

---

## 5. Kod ve belgeler

- **Yeni parçalar:** `ArrowText`, `Person`, `Specs`, `SponsorLogo`, `RouteError`, `useT`, `useScrollSpy`, `useShownAfter`, `reloadOnce`.
- **Kaldırılanlar:** `PagePlan`, `useBi`, `packages/shared/src/meta.ts`.
- **Yeni belgeler:** [`AGENTS.md`](AGENTS.md), [`docs/ai/MODEL-HANDOFF.md`](docs/ai/MODEL-HANDOFF.md), [`docs/ai/audit-2026-12-29/`](docs/ai/audit-2026-12-29/README.md) ve bu dosya.
- **Düzeltilen belgeler:** Diğer belgeler yeni kodla karşılaştırılıp düzeltildi. `CLAUDE.md` dosyasında yalnız eskimiş bilgiler değişti, kurallar aynı.
- **Teknik günlük:** [`docs/system/ARCHITECTURE.md`](docs/system/ARCHITECTURE.md) § 14.

---

## 6. Denenenler ve denenmeyenler

- **Geçti:** `npm run check` ve Firefox'ta 43 tarayıcı testi.
- **Denenmedi:** Chrome ve yeni iş akışı (ilk kez GitHub'da çalışacak), Safari, gerçek telefon, ekran okuyucu, Windows, sohbet uygulamalarındaki önizleme.

## 7. Hâlâ bekleyenler

- **İçerik:** ekip üyeleri, geçmiş olayları, ana sayfa videosu, atölye ve ekip fotoğrafları, Bartu'nun büyük fotoğrafı.
- **Kararlar:** sponsorların yazılı logo izni, resmî iletişim adresi, yayın tarihi ve diğerleri. Tam liste: [kulübün kararları](docs/ai/audit-2026-12-29/README.md#decisions-for-the-club).
