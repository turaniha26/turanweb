# Test Raporu

Sitenin ve repo'nun şu an ne kadar çalıştığını gösteren son kontrolün sonuçları. Her testin ne ölçtüğü, hedefi ve sonucu sade bir dille anlatılır. Tarih: 5 Aralık 2026.

> 🗓️ **Bu eski bir rapor (not: 30 Aralık 2026).** Sitenin 5–7 Aralık 2026'daki hâlini anlatır, bugünkü hâlini değil. Bugünkü durumu şunlar gösterir: `npm run check` (kod, içerik, dosya boyutları, hazır sayfalar), `npm run check:browser` (gerçek tarayıcıda testler) ve son denetim: [`docs/ai/audit-2026-12-29/README.md`](../ai/audit-2026-12-29/README.md).

**İşaretler:** ✅ hedefe ulaştı · ⚠️ çalışıyor ama hedefin altında · ❌ çalışmıyor · ⏳ insanların yapacağı bir işi bekliyor

---

## 1. Kısa özet

| Konu | Durum | Bir cümleyle |
|---|---|---|
| Kod ve içerik kontrolleri | ✅ | Hata yok; her push'ta GitHub otomatik kontrol ediyor |
| Sayfalar açılıyor mu? | ✅ | 9 adresin hepsi doğru sayfayı, doğru dilde açıyor |
| Telefon / tablet / bilgisayar görünümü | ✅ | 360, 768, 1280 ve 1920 piksel genişlikte taşma ya da bozulma yok |
| Erişilebilirlik | ✅ | 100/100 |
| Arama motoru uyumu (SEO) | ✅ | 100/100 |
| En iyi uygulamalar | ✅ | 100/100 (bu kontrolde bulunan favicon hatası düzeltildi) |
| Hız: bilgisayarda | ✅ | 100/100 |
| Hız: telefonda | ⚠️ | Canlı sitede 87/100. Hedef 90. Planlı çözüm 4. haftada |
| Güvenlik açığı taraması | ✅ | Kullanılan kütüphanelerde bilinen açık yok |
| Sitenin internette yayında olması | ✅ | `https://preview.turanteam.tr` yayında, HTTPS zorunlu (§ 5b) |

Not: Sitede henüz tasarım ve gerçek içerik yok; bunlar bilerek bekletiliyor. Bu testler sitenin **altyapısının** sağlam olduğunu gösteriyor. Puanlar tasarım ve içerik eklendikçe yeniden ölçülecek.

---

## 2. Otomatik kontroller (`npm run check` ve GitHub CI)

GitHub, her push'ta bu kontrolleri sırayla çalıştırır. Biri başarısız olursa CI kırmızı ✗ olur.

| # | Kontrol | Ne işe yarar? | Sonuç |
|---|---|---|---|
| 1 | Lint (`oxlint`) | Kodda yazım hatası ya da kötü alışkanlık var mı? | ✅ 0 hata |
| 2 | Typecheck (`tsc`) | Kod parçaları birbirine doğru veri gönderiyor mu? | ✅ 0 hata |
| 3 | İçerik kontrolü | `content/` içindeki JSON dosyaları kurallara uyuyor mu? | ✅ 4 dosyanın 4'ü geçerli (şu an boş listeler) |
| 4 | Video boyutu | Ana sayfa videosu 2 MB'ın altında mı? | ✅ 0 MB / 2 MB (video henüz yok) |
| 5 | Derleme (build) | Site, yayınlanabilir hale getirilebiliyor mu? | ✅ ~1 saniyede derleniyor |
| 6 | Site haritası | Arama motorları için sayfa listesi üretildi mi? | ✅ 10 adres (5 sayfa × 2 dil) |
| 7 | Panel sızıntısı | 2. fazın üye paneli kodu yanlışlıkla siteye girmiş mi? | ✅ Girmemiş |
| 8 | Lighthouse | Hız, erişilebilirlik ve SEO puanları (§ 4) | ✅ Geçiyor (telefon hızı uyarı veriyor) |

GitHub'daki son 3 CI çalışması: ✅ ✅ ✅

## 3. Sayfa testi (gerçek tarayıcıda)

Her adres Chrome'da açıldı. Sayfa başlığı, dil ve ekrandaki ilk yazı kontrol edildi.

| Adres | Beklenen | Görünen | Sonuç |
|---|---|---|---|
| `/` | Türkçe ana sayfa | "Turan İHA Takımı", dil `tr` | ✅ |
| `/projects` | Projeler | "Projeler" + "Bu bölümün içeriği hazırlanıyor." | ✅ |
| `/team` | Ekip | "Ekip" + hazırlanıyor mesajı | ✅ |
| `/history` | Geçmiş | "Geçmiş" + hazırlanıyor mesajı | ✅ |
| `/sponsors` | Sponsorlar | "Sponsorlar" + hazırlanıyor mesajı | ✅ |
| `/en` | İngilizce ana sayfa | "Turan UAV Team", dil `en` | ✅ |
| `/en/team` | İngilizce ekip | "Team" + "Content for this section is on its way." | ✅ |
| `/projects/yok` | Olmayan proje → 404 | "Sayfa bulunamadı" | ✅ |
| `/olmayan-sayfa` | Olmayan sayfa → 404 | "Sayfa bulunamadı" | ✅ |

Türkçe karakterler (İ, ı, ş, ğ, ö, ç, ü) bütün genişliklerde doğru görünüyor. İçerik henüz eklenmediği için sayfalar "hazırlanıyor" mesajı gösteriyor. Sahte içerik **bilerek** konmadı.

## 4. Lighthouse testi

### Lighthouse nedir?

Google'ın ücretsiz test aracı. Bir sayfayı açar ve dört konuda 0–100 arası puan verir. 90 ve üstü yeşil (iyi), 50–89 turuncu (geliştirilmeli), 50'nin altı kırmızı (kötü) sayılır.

| Kategori | Ne ölçer? | Neden önemli? | Hedefimiz |
|---|---|---|---|
| **Performans** | Sayfa ne kadar hızlı açılıyor ve kullanılabilir hale geliyor? | Yavaş site ziyaretçi kaybettirir, özellikle telefonda | ≥ 90 |
| **Erişilebilirlik** | Görme engelliler, klavye kullananlar ve renk körleri siteyi kullanabiliyor mu? | Herkes için site, ayrıca kalite göstergesi | ≥ 95 (bu kontrol CI'ı durdurur) |
| **En iyi uygulamalar** | Güvenli bağlantı, konsol hatası yokluğu, doğru resim boyutları | Teknik özen | ≥ 90 |
| **SEO** | Google sayfayı doğru anlayıp listeleyebiliyor mu? | İnsanların bizi bulması | ≥ 90 |

### Nasıl ölçtük?

- 3 sayfa: ana sayfa, projeler, İngilizce ekip.
- 2 cihaz:
  - **Telefon:** Lighthouse ortalama bir telefonu ve yavaş bir 4G bağlantısını taklit eder. Bilerek zor bir test.
  - **Bilgisayar.**
- Her ölçüm 3 kez yapıldı ve ortadaki değer alındı. Puanlar her çalıştırmada birkaç puan oynayabilir.

### Puanlar

| Sayfa | Cihaz | Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
|---|---|---|---|---|---|
| Ana sayfa `/` | 💻 Bilgisayar | ✅ 100 | ✅ 100 | ✅ 100* | ✅ 100 |
| Projeler `/projects` | 💻 Bilgisayar | ✅ 100 | ✅ 100 | ✅ 100* | ✅ 100 |
| Ekip `/en/team` | 💻 Bilgisayar | ✅ 100 | ✅ 100 | ✅ 100* | ✅ 100 |
| Ana sayfa `/` | 📱 Telefon | ⚠️ 84 | ✅ 100 | ✅ 100* | ✅ 100 |
| Projeler `/projects` | 📱 Telefon | ⚠️ 85 | ✅ 100 | ✅ 100* | ✅ 100 |
| Ekip `/en/team` | 📱 Telefon | ⚠️ 82 | ✅ 100 | ✅ 100* | ✅ 100 |
| **Hedef** | | **≥ 90** | **≥ 95** | **≥ 90** | **≥ 90** |

\* İlk ölçümde 96 çıktı. Sebep: Tarayıcı sekme simgesini (favicon) bulamıyordu, çünkü bağlantısı yanlışlıkla silinmişti. Bağlantı geri eklendi ve yeniden ölçümde 100 oldu.

### Hız ölçümlerinin anlamı (telefon, ana sayfa)

| Ölçüm | Kısaltma | Basitçe | Bizim değer | İyi sayılan | Durum |
|---|---|---|---|---|---|
| İlk içerik | FCP | Ekranda ilk yazı ne zaman çıkıyor? | 1,8 sn | ≤ 1,8 sn | ✅ sınırda |
| En büyük içerik | LCP | Sayfanın ana parçası ne zaman görünüyor? | 1,9 sn | ≤ 2,5 sn | ✅ |
| Toplam engellenme | TBT | Sayfa açılırken ne kadar süre tıklamalara cevap veremiyor? | 580 ms | ≤ 200 ms | ⚠️ puanı düşüren bu |
| Kayma | CLS | Sayfa yüklenirken öğeler yerinden oynuyor mu? | 0 | ≤ 0,1 | ✅ mükemmel |
| Hız indeksi | SI | Sayfa ne kadar çabuk dolu görünüyor? | 1,8 sn | ≤ 3,4 sn | ✅ |

### Telefonda neden 90'ın altında? Ne yapılacak?

- **Sebep:** Site şu an tarayıcıda JavaScript ile oluşturuluyor. Yavaş bir telefon, sayfayı göstermeden önce yaklaşık 400 kB'lık kodu (sıkıştırılmış hali 127 kB) işlemek zorunda. TBT'yi yükselten bu.
- **Şimdiye kadar yapılanlar:**
  - Gereksiz kod tarayıcıya giden pakete girmiyor (puan 76'dan 84'e çıktı).
  - Sayfalar ihtiyaç oldukça ayrı ayrı yükleniyor.
- **Planlı çözüm (4. hafta):** Sayfaları derleme sırasında hazır HTML olarak üretmek (prerender). Telefon, kodu işlemeden önce sayfayı gösterebilir. Bu genelde 90'ın üstüne çıkarır.
- **Şimdilik:** Telefon hızı CI'da **uyarı** veriyor ama push'u durdurmuyor. 4. haftada hedef tutunca yeniden **durdurucu** yapılacak (`docs/project/ROADMAP.md` adım 4.1).

## 5. Diğer kontroller

| Kontrol | Nasıl bakıldı? | Sonuç |
|---|---|---|
| Güvenlik açığı | `npm audit`: kullanılan kütüphanelerde bilinen açık var mı? | ✅ 0 açık |
| Klavye ile kullanım | "İçeriğe geç" bağlantısı, görünür odak çerçevesi, menü `nav` içinde | ✅ Kodda var; Lighthouse erişilebilirlik 100 |
| Hareket hassasiyeti | Animasyonu kapatmak isteyen kullanıcılar için ayar | ✅ `reset.css` içinde |
| Koyu tema | Bilgisayar koyu temadaysa site de koyu açılır | ✅ Renkler tanımlı (marka renkleri gelince yeniden kontrol edilecek) |
| Gizli bilgi | Repo'da şifre, token ya da e-posta var mı? | ✅ Yok; ekip kayıtlarında e-posta alanı bile yok |
| İlham siteleri | Repo'da adları ya da adresleri geçiyor mu? | ✅ Geçmiyor; liste sadece yerel bilgisayarda |

## 5b. Canlı site testi (7 Aralık 2026, yayından sonra)

Adres: **https://preview.turanteam.tr** 🔒

### Bağlantı ve güvenlik

| Kontrol | Sonuç | Durum |
|---|---|---|
| Cloudflare `preview` kaydı | `CNAME` → `turaniha26.github.io`, DNS only | ✅ |
| GitHub DNS kontrolü | "DNS check successful" | ✅ |
| HTTPS sertifikası | Let's Encrypt, 7 Mart 2027'ye kadar geçerli, GitHub kendiliğinden yeniler | ✅ |
| `http://` → `https://` yönlendirmesi | Enforce HTTPS açık; 301 ile güvenli adrese gidiyor | ✅ |
| Yayın iş akışı ve CI | İkisi de yeşil | ✅ |

### Sayfalar (gerçek Chrome'da açıldı)

| Adres | Görünen | Durum |
|---|---|---|
| `/` | "Turan İHA Takımı", Türkçe | ✅ |
| `/projects`, `/team`, `/history`, `/sponsors` | Doğru başlıklar, "hazırlanıyor" mesajı | ✅ |
| `/en`, `/en/sponsors` | "Turan UAV Team", "Sponsors", İngilizce | ✅ |
| `/projects/yok` | "Sayfa bulunamadı" | ✅ |
| `sitemap.xml`, `robots.txt`, `favicon.svg` | Yayında | ✅ |
| Alt sayfaların arka plandaki durum kodu | Sayfa doğru görünüyor ama sunucu "404" kodu dönüyor (GitHub Pages'in tek sayfalık sitelerdeki bilinen davranışı). Ziyaretçi fark etmez; 4. haftadaki ön-üretimle düzelecek | ⚠️ |

**Bu testte bulunup düzeltilen hata:** `/sponsors` adresi önce `/sponsors/` adresine yönleniyordu, çünkü sponsor logoları için açılan `public/sponsors/` klasörü sayfa adresiyle aynı adı taşıyordu. Klasör `public/images/sponsors/` oldu ve kurallara "`public/` içindeki klasör adı bir sayfa adresiyle aynı olamaz" maddesi eklendi.

### Lighthouse: canlı site (ana sayfa, 3 ölçümün ortası)

| Cihaz | Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
|---|---|---|---|---|
| 💻 Bilgisayar | ✅ 100 | ✅ 100 | ✅ 100 | ✅ 100 |
| 📱 Telefon | ⚠️ 87 | ✅ 100 | ✅ 100 | ✅ 100 |
| **Hedef** | **≥ 90** | **≥ 95** | **≥ 90** | **≥ 90** |

| Telefon ölçümü | Değer | İyi sayılan | Durum |
|---|---|---|---|
| İlk içerik (FCP) | 1,6 sn | ≤ 1,8 sn | ✅ |
| En büyük içerik (LCP) | 1,6 sn | ≤ 2,5 sn | ✅ |
| Toplam engellenme (TBT) | 478 ms | ≤ 200 ms | ⚠️ |
| Kayma (CLS) | 0 | ≤ 0,1 | ✅ |

Canlı sitede telefon puanı 87 (yerelde 84 idi; GitHub'ın sunucusu dosyaları sıkıştırıp hızlı gönderiyor). 90 için 4. haftadaki ön-üretim planı geçerli.

## 6. Çalışmayan / bekleyen

Öncelik sırasına göre tam liste: `docs/project/ROADMAP.md` → "Priority order".

| Konu | Durum | Neden? | Kim çözer? |
|---|---|---|---|
| GitHub Pages | ⏳ Kapalı görünüyor | Settings → Pages ayarı seçilmemiş ya da kaydedilmemiş | R1: H1 |
| İlk yayın | ⏳ | Yukarıdaki ikisinden sonra | R1: H4, sonra Claude kontrol eder |
| Tasarım ve içerik | ⏳ Bilerek bekliyor | Marka renkleri, logo ve gerçek içerik gelmeden tasarım yapılmıyor | R3, R4: H7–H13 |
| Telefon hızı 90 | ⚠️ | Yukarıda anlatıldı | Claude, 4. hafta |

## 7. Bu testleri sen nasıl çalıştırırsın?

| Test | Komut | Ne görmelisin? |
|---|---|---|
| Hepsi bir arada | `npm run check` | Sonunda `built` ve `sitemap: 10 urls`, hiç `FAIL` yok |
| Sadece içerik | `npm run validate:content` | Her satırda `ok` |
| Siteyi görmek | `npm run dev` → <http://localhost:5173> | Sayfalar açılıyor, menü çalışıyor |
| Lighthouse (kendi Chrome'unla) | Chrome'da sayfayı aç → F12 → **Lighthouse** sekmesi → Analyze | Yukarıdaki puanlara yakın değerler |
| CI sonucu | GitHub → Actions sekmesi | En üstteki çalışma yeşil ✓ |

Not: Chrome'daki Lighthouse, senin bilgisayarının hızına ve açık eklentilere göre birkaç puan farklı çıkabilir. Gizli pencerede ölçmek daha doğru sonuç verir.
