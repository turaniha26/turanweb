# Başlangıç Rehberi

Bu repo'ya yeni katılan, yazılım ve sunucu konularını henüz bilmeyen ekip üyeleri için yazılmış, adım adım bir rehber. Hiçbir şey bilmediğini varsayar.

---

## 1. Bu repo ne?

Burası **Turan Havacılık ve Bilişim Kulübü web sitesinin** bütün dosyalarının durduğu yer. Kod, metinler, fotoğraflar ve belgeler hepsi burada.

- **Repo (depo):** Projenin bütün dosyalarını ve her değişikliğin geçmişini tutan klasör. Bizimki GitHub'da: `turaniha26/turanweb`.
- **Git:** Dosyalardaki değişiklikleri kaydeden program. "Kim, neyi, ne zaman değiştirdi?" sorusunun cevabını tutar. Bir şey bozulursa eski hale dönebiliriz.
- **GitHub:** Repo'nun internetteki kopyası. Ekip oradan paylaşır.

## 2. Sözlük: duyacağın kelimeler

| Kelime | Basitçe ne demek |
|---|---|
| **Commit** | Bir değişikliği "kaydet" demek. Her commit'in kısa bir açıklaması olur |
| **Push** | Bilgisayarındaki commit'leri GitHub'a göndermek |
| **Pull** | GitHub'daki yeni değişiklikleri bilgisayarına almak |
| **Branch (dal)** | Ana çizgiyi bozmadan çalışmak için ayrı bir kopya. Bizim çalışma dalımız 10 Aralık 2026'dan beri `main`. **`main`'e yapılan her push, kontroller yeşilse siteyi günceller**, o yüzden önce `npm run check` çalıştır |
| **Node.js** | JavaScript'i bilgisayarda çalıştıran program. Siteyi hazırlamak için gerekir (sürüm 24) |
| **npm** | Node ile gelen paket yöneticisi. `npm install` gerekli kütüphaneleri indirir, `npm run ...` hazır komutları çalıştırır |
| **Paket / kütüphane** | Başkalarının yazdığı, bizim kullandığımız hazır kod (React gibi) |
| **React** | Web sayfasını parça parça (bileşen) kurmamızı sağlayan kütüphane |
| **TypeScript (.ts / .tsx)** | Hataları daha yazarken yakalayan JavaScript. `.tsx` = içinde sayfa parçası olan TypeScript |
| **Bileşen (component)** | Sayfanın tekrar kullanılabilen bir parçası: menü, kutu, buton |
| **JSON (.json)** | Verinin düzenli yazıldığı metin dosyası. İçeriklerimiz (projeler, ekip) bu formatta |
| **Şema** | "Bu JSON'da hangi alanlar olmalı?" kuralları. Yanlış yazarsan şema seni uyarır |
| **Build (derleme)** | Kodu tarayıcının anlayacağı son haline çevirmek. Sonuç `frontend/dist/` klasörüne çıkar |
| **CI** | GitHub'ın her push'ta otomatik çalıştırdığı kontroller. Yeşil ✓ her şey yolunda, kırmızı ✗ bir şey bozuk demek. Kırmızıysa site güncellenmez, eski hali yayında kalır |
| **Deploy (yayınlama)** | Hazır siteyi internete koymak. Biz önce GitHub Pages'e koyuyoruz |
| **GitHub Pages** | GitHub'ın ücretsiz site barındırma hizmeti. Önizleme adresimiz: `preview.turanteam.tr` |
| **DNS / Cloudflare** | Alan adını (`turanteam.tr`) doğru sunucuya yönlendiren ayarlar. Bizde Cloudflare'de duruyor |
| **Token (tasarım)** | Renk, yazı tipi ve boşluk değerlerinin tek yerde tutulduğu değişkenler. `tokens.css` dosyasında |
| **i18n** | Sitenin çok dilli olması (Türkçe + İngilizce) |
| **Slug** | Adres çubuğundaki kısa isim: `/projects/turan-1/` içindeki `turan-1` |

## 3. En kolay yol: bilgisayarına hiçbir şey kurmadan

Fotoğraf yüklemek, içerik eklemek ya da yazı düzeltmek için **hiçbir program kurman gerekmez**:

1. GitHub'a giriş yap. Repoya yazma iznin de olmalı; izni R1 verir.
2. Repo'nun [ana sayfasındaki](../../README.md) 🧭 **"Ne yapmak istiyorsun?"** tablosundan işini bul.
3. 🔗 bağlantıya tıkla. Doğru klasör, doğru dalda (`main`) açılır.
4. Dosyanı sürükle bırak ya da metni düzenle, sonra yeşil **Commit changes** düğmesine bas.
5. Birkaç dakika sonra [Actions](https://github.com/turaniha26/turanweb/actions?query=branch%3Amain) sayfasında en üstteki **Check and publish** satırı 🟢 yeşilse iş tamam: site güncellendi.

Aşağıdaki kurulum sadece bilgisayarında siteyi görmek ya da kod yazmak isteyenler için.

## 3b. Bilgisayarını hazırla (bir kerelik, isteğe bağlı)

1. **Git'i kur:** <https://git-scm.com>
2. **Node 24'ü kur:** Önce nvm'i kur (Linux/Mac), sonra terminalde `nvm install 24` yaz. Windows kullanıyorsan Node 24 kurulum dosyasını indir. Komutlar Windows'ta henüz denenmedi; takılırsan sor.
3. **Repo'yu indir:**
   ```bash
   git clone https://github.com/turaniha26/turanweb.git
   cd turanweb
   git checkout main
   ```
4. **Kütüphaneleri indir:** `npm install`
5. **Siteyi kendi bilgisayarında aç:** `npm run dev` yaz, sonra tarayıcıda <http://localhost:5173> adresine git. Durdurmak için terminalde `Ctrl + C`.

## 4. En sık yapacağın iş: içerik eklemek

Örnek: yeni bir proje eklemek.

1. Önce güncel hali al: `git pull`
2. `content/projects/index.json` dosyasını aç. [`README.md`](../../README.md) içindeki örneğe bakarak yeni bir kayıt ekle.
3. Fotoğrafı `frontend/public/images/projects/` klasörüne koy. Adı projenin slug'ı olsun: `turan-1.avif`. Kurallar: [`docs/system/CONVENTIONS.md`](../system/CONVENTIONS.md) § 5.
4. Kontrol et: `npm run validate:content`. Hata varsa hangi dosyada, hangi kayıtta ve hangi alanda olduğunu yazar (`[0]` ilk kayıt demek).
5. Her şeyi kontrol et: `npm run check`. Sayfaların görünümünü ya da kodunu değiştirdiysen ayrıca `npm run check:browser`: bütün sayfaları bilgisayarındaki Chrome ya da Firefox'ta dener.
6. Kaydet ve gönder:
   ```bash
   git add .
   git commit -m "Add TURAN-1 project"
   git push origin main
   ```
7. GitHub'da **Actions** sekmesine bak. En üstteki **Check and publish** satırında yeşil ✓ görürsen tamamdır: site güncellendi.

Git kullanmak istemiyorsan dosyaları altyapı sorumlusuna (R1) gönder, o ekler.

## 5. Asla yapma

- `npm run check` hatasız geçmeden `main` dalına push yapma. Kontrollerden geçen her değişiklik siteye çıkar.
- Repo'ya şifre, token, e-posta adresi ya da telefon numarası koyma. **Repo herkese açık**, herkes görür.
- Sayı, başarı, alıntı ya da kişi uydurma. Her bilginin bir kaynağı olmalı.
- İzin almadan kimsenin fotoğrafını koyma.
- Ne yaptığını bilmediğin bir dosyayı silme. Önce [Dosya Rehberi](DOSYA-REHBERI.md)'ne bak, emin değilsen sor.

## 6. Bir şey bozulursa

| Durum | Ne yap |
|---|---|
| `npm run check` hata veriyor | Mesajın ilk satırını oku. `FAIL content/...` içerik hatasıdır ve hangi alan olduğunu yazar |
| "JSON okunamadı" yazıyor | Bir virgül, tırnak ya da parantez eksik veya fazla. Son değiştirdiğin satıra ve bir üstüne bak |
| GitHub'da CI kırmızı ✗ | Actions → kırmızı çalışma → kırmızı adım. Hata orada yazıyor. Bu sırada eski site yayında kalır |
| `npm install` hata veriyor | `node -v` yaz. `v24` ile başlamıyorsa `nvm use 24` |
| Bir dosyayı yanlışlıkla değiştirdin | `git checkout -- dosya-yolu` dosyayı son kayıtlı haline döndürür |
| Hiçbir şey anlamadın | Sor. Soru sormak, bir şeyi bozmaktan iyidir |

## 7. Sonra ne okumalıyım?

| Ne öğrenmek istiyorsun | Dosya |
|---|---|
| Hangi dosya ne işe yarıyor (basit anlatım) | [`docs/guide/DOSYA-REHBERI.md`](DOSYA-REHBERI.md) |
| Dosyalara nasıl isim verilir | [`docs/system/CONVENTIONS.md`](../system/CONVENTIONS.md) |
| Sırada hangi işler var (önem sırasına göre) | [`docs/project/ROADMAP.md`](../project/ROADMAP.md), [`docs/project/HUMAN-TASKS.md`](../project/HUMAN-TASKS.md) |
| Test sonuçları (raporun tarihine bak) | [`docs/guide/TEST-RAPORU.md`](TEST-RAPORU.md) |
| Tüm belgelerin listesi | [`docs/README.md`](../README.md) |
