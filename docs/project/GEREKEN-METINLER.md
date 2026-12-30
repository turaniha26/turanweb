# Gereken metinler

Sitedeki her boş yazı alanının yerine gelecek metinler ve her birinin konacağı dosya. Görseller için: `GEREKEN-GORSELLER.md`.

**Durum 2026-12-30:** Ana sayfa, Projeler, Ekip ve Sponsorlar metinleri yazıldı; kulüp bunları kontrol edecek (H45). Eksik olanlar: kişiler (H10, H30), geçmiş (H11) ve projelerin ayrıntıları. Henüz yarışma sonucu yok; sonuç tablosu ve derece alanları siteden kaldırıldı (2026-12-24). Sonuç gelince geri eklenir.

**Kurallar**
- Her metin **Türkçe ve İngilizce** yazılır.
- Uydurma isim, sayı, derece veya alıntı yok. Her bilginin bir kaynağı olmalı (Instagram gönderisi, resmi sonuç listesi, okul sitesi). Kaynağı metnin yanına not et.
- Bilinmeyen bir şeyi tahminle doldurma; boş bırak.
- Kısa ve sade yaz: başlıklar birkaç kelime, açıklamalar 1–3 cümle.
- Metinleri bir dosyada topla ve R1 ya da R2'ye ver; siteye onlar (ya da Claude) yerleştirir. Aşağıdaki dosya adları onlar için.
- "Tüzük", kulübün tüzüğüdür (PDF). Repoda yok ve eklenmez; R1'den iste.
- `locales/…/home.json` gibi kısa yollar şu klasördedir: `frontend/src/lib/i18n/locales/`. Türkçe metin `tr/`, İngilizce metin `en/` klasöründeki dosyaya yazılır.

## Ana sayfa
| Metin | Uzunluk | Dosya | Durum |
|---|---|---|---|
| Tanıtım metni | 2 cümle | `locales/…/home.json` | ✅ Yazıldı (uçaklar ve VTOL hedefi) |
| "Biz kimiz" metni | 3 cümle | `locales/…/home.json` | ✅ Tüzükten yazıldı (§ 1.1, 4.1) |
| Her uçak için ad, tür, gövde | 1 satır | `content/projects/index.json` | ✅ Canan, Cenan, Bartu. Eksikler aşağıda, "Teknik özellikler" satırında |

## Projeler (her proje için)
Dosya: `content/projects/index.json`

| Metin | Dosyadaki alan | Durum |
|---|---|---|
| Projeler sayfası giriş cümlesi | `locales/…/projects.json` | ✅ Yazıldı |
| Proje adı | `titleTr`, `titleEn` | ✅ Altı projenin hepsi |
| Kısa özet (1 cümle) | `summaryTr`, `summaryEn` | ✅ Altı projenin hepsi. CNC'ninki henüz bilgi vermiyor: tezgâh ne yapıyor, hangi parçalar için kullanılıyor? |
| Uzun açıklama (1–3 paragraf) | `bodyTr`, `bodyEn` | ✅ Kameralı dron ve VTOL. Eksik: Canan, Cenan, Bartu, CNC |
| Durum | `status` | ✅ Kameralı dron ve VTOL (planlanan). Eksik: Canan, Cenan, Bartu (prototip mi, uçuş testi yapıldı mı?) ve CNC (planlanıyor mu, çalışan bir prototip mi?) |
| Yıl | `year` | Hiçbir projede yok |
| Teknik özellikler | `specs` | ✅ Üç uçağın türü ve gövdesi, Cenan'ın uçuş kontrol kartı. Eksik: Canan ve Bartu'nun uçuş kontrol kartı. Biliniyorsa hepsi için kanat açıklığı, ağırlık, uçuş süresi |
| Fotoğraf açıklaması (1 cümle) | `coverAltTr`, `coverAltEn` | ✅ Üç fotoğraf. Her yeni fotoğraf için gerekli: fotoğrafta ne görünüyor? Göremeyen ziyaretçiler bunu dinler |
| Bağlantılar (isteğe bağlı) | `links` | YouTube, GitHub ya da PDF adresi |
| Yapım aşamaları | henüz yok | Tarih + kısa olay. Sitede henüz yeri yok; metinler gelince eklenir |
| Özellik etiketleri | `tags` | Sitede gösterilmiyor; şimdilik gerekmiyor |

## Ekip
Kişiler için dosya: `content/team/index.json`. Önce izin alınır (H22); e-posta ve telefon yazılmaz.

| Metin | Dosya ya da alan | Durum |
|---|---|---|
| Takımın nasıl çalıştığı | `locales/…/team.json` | ✅ Tüzükten yazıldı (§ 4.1, 4.8, 7) |
| Her departman: ne yapar | `locales/…/team.json` | ✅ Tüzükten yazıldı (§ 4.7) |
| Danışman öğretmen, takım kaptanı, iki takım koordinatörü | `department` alanı yazılmaz | Eksik: ad + görev (görev TR + EN) |
| Beş departman kaptanı | `"lead": true` | Eksik: ad, departman, görev (TR + EN) |
| Her üye | `department` | Eksik: ad, departman, görev (TR + EN) |
| Mezunlar | `"active": false`, `graduationYear` | Eksik: ad, mezuniyet yılı, departman, görev (görev sitede görünmez ama dosya ister) |
| Kısa tanıtım | `bioTr`, `bioEn` | Sitede gösterilmiyor; şimdilik gerekmiyor |

## Geçmiş
Dosya: `content/history/index.json`. İlk olay gelene kadar sayfada kısa bir metin duruyor (`locales/…/history.json`).

| Metin | Not |
|---|---|
| Kuruluş hikâyesi | Eksik. Kısa paragraf: ne zaman, kim, neden. Ekip gönderecek; ilk olay olarak yazılır |
| Her olay | Eksik. Tarih (gün, ay ya da sadece yıl) · başlık · 1–2 cümle açıklama · kaynak. Kaynak bir web adresiyse sitede bağlantı olarak görünür. Fotoğrafı varsa fotoğrafta ne göründüğü de yazılır (`imageAltTr`, `imageAltEn`) |

## Sponsorlar
| Metin | Dosya | Durum |
|---|---|---|
| Destekçilere teşekkür cümlesi | `locales/…/sponsors.json` | Eksik: 1 cümle |
| Neden bize destek olmalı | `locales/…/sponsors.json` | ✅ Tüzükten yazıldı (§ 4.7.5.1, 10.1–10.4) |
| Sponsor olma çağrısı | `locales/…/sponsors.json` | ✅ Şimdilik "Instagram'dan yazın". Resmî iletişim yolu seçilince değişir (H31) |
| Her sponsor: ad, web adresi | `content/sponsors/index.json` | ✅ Üç ad. Eksik: web adresleri, yazılı izinler (H16) ve bir kontrol: sitede "Melidium Hotel", logoda "Hotel Melidium" yazıyor. Seviye (platin / altın / gümüş / destekçi) dosyada durur, sitede gösterilmez |

## Tüm site
| Metin | Not |
|---|---|
| Gizlilik notu | Eksik. Birkaç cümle, TR + EN: hangi isim ve fotoğraflar neden sitede? Danışman öğretmen hazırlar (H22); site duyurulmadan önce gerekli |

## Zaten yazılı olanlar (sadece kontrol et)
- Sayfa açıklamaları (Google'da görünen kısa metinler): her sayfanın kendi dosyasındaki `description` satırı (`locales/…/home.json`, `projects.json`, `team.json`, `history.json`, `sponsors.json`)
- Menü, buton ve sayfa altı yazıları: `locales/…/common.json`
