# Gereken görseller ve videolar

Sitedeki her gri "yer tutucu" kutunun yerine gelecek dosyalar. Dosya adları `docs/system/CONVENTIONS.md` § 5'e uyar: küçük harf, Türkçe karakter ve boşluk yok, `-` ile ayrılır.

**Durum 2026-12-30:** Üç uçak fotoğrafı, üç sponsor logosu ve paylaşım resmi hazır. En acil olanlar: Bartu'nun daha büyük bir fotoğrafı, uçuş videosu (H13) ve atölye fotoğrafı.

**Kim yapar?** R3 toplar (görev H48). Dosyaları siteye R1 ya da R2 koyar.

**Kurallar:** Fotoğraflar `.avif` ya da `.webp`, logolar `.svg` (yoksa büyük ve arka planı şeffaf `.png`) olsun. Kişi fotoğrafı için önce kişinin (ve velisinin) izni alınır. Sponsor logosu için sponsorun yazılı izni gerekir. Hiçbir görsel internetten rastgele alınmaz.

**Göndermeden önce:** Fotoğrafı küçültme, çekildiği hâliyle gönder (en az 1600 piksel genişlik). Siteye uygun dosyayı R1/R2 hazırlar: `images/projects/`, `images/history/` ve `images/club/` klasörlerinde bir fotoğraf en fazla 400 KB, `images/team/` ve `images/sponsors/` klasörlerinde en fazla 150 KB olabilir.

## Ana sayfa
| Görsel | Oran | Klasör ve ad | Not |
|---|---|---|---|
| Uçuş videosu | 16:9 | `frontend/public/media/hero/hero.webm` + `hero.mp4` | Sessiz, döngülü, 6–10 saniye; video ve kapak toplam ≤ 2 MB. Görüntüde yazı olmasın: başlık videonun altında duruyor. Uçak ortada kalsın: bilgisayarda görüntünün üstü ve altı kırpılır |
| Video kapak resmi | 16:9 | `media/hero/hero-poster.avif` | Videonun ilk karesi. Video gecikirse önce iyi bir uçuş fotoğrafı da olur; onda da yazı olmasın |
| Atölyede ekip | Kareye yakın | `images/club/workshop.avif` | "Biz kimiz" bölümü. Kişiler ortada dursun, çevrelerinde boşluk kalsın: çerçeve küçük dizüstünde dikey, büyük ekranda kareye yakın, telefonda yatay (3:2) |
| İHA fotoğrafları (her uçak için 1) | 4:3 | `images/projects/<slug>.avif` | ✅ 3 tane eklendi: `canan`, `cenan`, `bartu`. ⚠️ Bartu'nun fotoğrafı çok küçük (336×252 piksel) ve bulanık görünüyor: en az 1600 piksel genişliğinde yenisi gerekiyor. Yeni uçak olursa ekle |
| Departman kaptanları (5 kişi) | 4:5 (dikey) | `images/team/<ad-soyad>.avif` | Ekip sayfasıyla aynı dosya |
| Sponsor logoları | serbest | `images/sponsors/<id>.svg` ya da `.png` | ✅ 3 logo eklendi; ayrıntı aşağıda, "Sponsorlar" bölümünde |

## Projeler
| Görsel | Oran | Klasör ve ad | Not |
|---|---|---|---|
| Her proje için 1 fotoğraf | 4:3 | `images/projects/<slug>.avif` | Listede ve projenin kendi sayfasında aynı dosya kullanılır. ✅ Canan, Cenan, Bartu. Eksik: CNC. Kameralı dron ve VTOL henüz yapılmadı |
| Galeri (3–6 fotoğraf) | serbest | `images/projects/<slug>-01.avif`, `<slug>-02.avif` … | Yapım aşamaları, uçuş anları. Sitede henüz yeri yok; fotoğraflar gelince eklenir |

Her fotoğrafla birlikte, fotoğrafta ne göründüğünü anlatan bir cümle de gönder (`GEREKEN-METINLER.md`, "Fotoğraf açıklaması").

## Ekip
| Görsel | Oran | Klasör ve ad | Not |
|---|---|---|---|
| Toplu ekip fotoğrafı (herkes) | 21:9 (çok geniş) | `images/club/team.avif` | Yan yana durun; fotoğrafın üstü ve altı kırpılır |
| Danışman öğretmen | 4:5 (dikey) | `images/team/<ad-soyad>.avif` | |
| Takım kaptanı | 4:5 (dikey) | `images/team/<ad-soyad>.avif` | |
| Takım koordinatörleri (2 kişi) | 4:5 (dikey) | `images/team/<ad-soyad>.avif` | |
| Departman kaptanları (5 kişi) | 4:5 (dikey) | `images/team/<ad-soyad>.avif` | Yüzün çevresinde bol boşluk bırak: geniş ekranlarda Ekip sayfası bu fotoğrafı her departmanda başka türlü kırpar (dikey, kare ya da yatay) |
| Üyeler | 1:1 (kare) | `images/team/<ad-soyad>.avif` | Yüz ortada, biraz yukarıda |

## Geçmiş
| Görsel | Oran | Klasör ve ad | Not |
|---|---|---|---|
| Her olay için fotoğraf | 4:3 | `images/history/<olay-id>.avif` | Bu sayfada fotoğraf kırpılmaz |

## Sponsorlar
| Görsel | Klasör ve ad | Not |
|---|---|---|
| Logolar | `images/sponsors/<id>.svg` ya da `.png` | ✅ Metal İş, Unique Automatic Doors, Melidium Hotel (`.png`, 600 piksel genişlik) |

Sponsordan SVG ya da büyük, arka planı şeffaf bir PNG iste; mümkünse biri açık, biri koyu zemin için iki sürüm. Şimdiki logolar iki zeminde birden iyi okunmuyor; bu yüzden site her logoyu çizildiği zeminin (beyaz ya da siyah) üstünde gösteriyor. Unique Automatic Doors ile logonun içindeki küçük yazıyı da kontrol et ve logonun son sürümünü iste.

## Tüm site (paylaşım kartları)
| Görsel | Boyut | Klasör ve ad | Not |
|---|---|---|---|
| WhatsApp / sosyal medya önizlemesi | 1200×630 | `og/home.jpg` | ✅ Hazır (2026-12-30); bütün sayfalar için tek resim |

Fotoğrafların nasıl yükleneceği `README.md` § "Ne yapmak istiyorsun?" bölümünde anlatılıyor.
