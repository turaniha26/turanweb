# Gereken görseller ve videolar

Sitedeki her gri "yer tutucu" kutunun yerine gelecek dosyalar. Dosya adları `docs/system/CONVENTIONS.md` § 5'e uyar: küçük harf, Türkçe karakter ve boşluk yok, `-` ile ayrılır.

**Kurallar:** Fotoğraflar `.avif` ya da `.webp`, logolar `.svg` olsun. Kişi fotoğrafı için önce kişinin (ve velisinin) izni alınır. Sponsor logosu için sponsorun yazılı izni gerekir. Hiçbir görsel internetten rastgele alınmaz.

## Ana sayfa
| Görsel | Oran | Klasör ve ad | Not |
|---|---|---|---|
| Tam ekran uçuş videosu | 16:9 | `frontend/public/media/hero/hero.webm` + `hero.mp4` | Sessiz, döngülü; video ve kapak toplam ≤ 2 MB |
| Video kapak resmi | 16:9 | `media/hero/hero-poster.avif` | Videonun ilk karesi |
| Atölyede ekip | 3:2 | `images/team/atolye.avif` | "Biz kimiz" bölümü |
| İHA fotoğrafları (her uçak için 1) | 4:3 | `images/projects/<slug>.avif` | ✅ 3 tane eklendi: `fixed-wing`, `high-wing`, `quadcopter`. Yeni uçak olursa ekle |
| Departman sorumluları (5 kişi) | 4:5 | `images/team/<ad-soyad>.avif` | Ekip sayfasıyla aynı dosya |
| Sponsor logoları | serbest | `images/sponsors/<id>.svg` | Sponsor varsa |

## Projeler
| Görsel | Oran | Klasör ve ad |
|---|---|---|
| Proje kartı (her proje) | 4:3 | `images/projects/<slug>.avif` |
| Proje detayı: büyük fotoğraf | 16:9 | `images/projects/<slug>-01.avif` |
| Proje detayı: galeri (3–6 fotoğraf) | serbest | `images/projects/<slug>-02.avif` … |

## Ekip
| Görsel | Oran | Klasör ve ad |
|---|---|---|
| Toplu ekip fotoğrafı (herkes) | 21:9 | `images/team/ekip.avif` |
| Danışman öğretmen | 4:5 | `images/team/<ad-soyad>.avif` |
| Takım kaptanı | 4:5 | `images/team/<ad-soyad>.avif` |
| Departman sorumluları | 4:5 | `images/team/<ad-soyad>.avif` |
| Üyeler | 1:1 | `images/team/<ad-soyad>.avif` |

## Geçmiş
| Görsel | Oran | Klasör ve ad |
|---|---|---|
| Her olay için fotoğraf | 4:3 | `images/history/<olay-id>.avif` |

## Sponsorlar
| Görsel | Klasör ve ad |
|---|---|
| Logolar (seviyeye göre) | `images/sponsors/<id>.svg` |

## Tüm site (paylaşım kartları)
| Görsel | Boyut | Klasör ve ad | Not |
|---|---|---|---|
| WhatsApp / sosyal medya önizlemesi | 1200×630 | `og/home.png`, `og/projects.png` … | Claude logo ve başlıkla hazırlayabilir |

Fotoğrafların nasıl yükleneceği `README.md` § "Ne yapmak istiyorsun?" bölümünde anlatılıyor.
