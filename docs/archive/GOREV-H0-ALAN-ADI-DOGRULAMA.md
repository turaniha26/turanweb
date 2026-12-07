# Görev H0: Alan Adını GitHub'da Doğrulamak

> 🗄️ **Arşiv (7 Aralık 2026).** Görev tamamlandı: `turanteam.tr` GitHub'da doğrulandı. TXT kaydı `_github-pages-challenge-turaniha26` Cloudflare'de duruyor (dışarıdan kontrol edildi). **Bu kaydı silmeyin.**

`turanteam.tr` alan adını GitHub'da `turaniha26` hesabına ait olarak doğrulamanın adım adım anlatımı. Görev bitince bu dosya `docs/archive/` klasörüne taşınır.

| | |
|---|---|
| **Görev** | H0 (`docs/project/HUMAN-TASKS.md`) |
| **Öncelik** | İsteğe bağlı ama önerilir |
| **Kim yapar?** | `turaniha26` hesabına giriş yapabilen biri + Cloudflare erişimi olan biri (R1) |
| **Süre** | ~5 dakika (+ en fazla 10 dakika bekleme) |
| **Durum** | ✅ Tamamlandı (7 Aralık 2026) |

---

## Ne işe yarar?

`turanteam.tr` ve bütün alt adreslerini (örneğin `preview.turanteam.tr`) **sadece bizim hesabımızın** GitHub sitelerine bağlanabilir hale getirir. Böylece başka biri adresimizi kendi GitHub sitesine bağlayıp bizim adımıza sayfa yayınlayamaz.

Site bu işlem sırasında **kesilmez**. Mevcut hiçbir ayar değişmez; sadece yeni bir kayıt eklenir.

---

## Adım 1: GitHub'da doğrulama kodunu al

1. `turaniha26` hesabıyla GitHub'a giriş yap.
2. Sağ üstteki **profil resmine** tıkla → açılan menüden **⚙️ Settings**'e tıkla.
   - ⚠️ Bu, repo'nun Settings sekmesi **değil**, hesabın ayarları. Adres çubuğunda `github.com/settings/...` yazmalı.
   - Repo kişisel hesaba ait (organizasyona değil), bu yüzden ayar hesap ayarlarında.
3. Soldaki menüde **Code, planning, and automation** başlığının altında **Pages**'e tıkla.
4. **Verified domains** bölümünde **Add a domain** düğmesine bas.
5. Kutuya şunu yaz:

| Kutu | Ne yazılacak? |
|---|---|
| **What domain would you like to add?** | `turanteam.tr` (başında `preview.`, `www.` ya da `https://` olmadan) |

6. **Add domain**'e bas.
7. GitHub bir **TXT kaydı** gösterir. Bu sayfayı **kapatma**. İki bilgiyi kopyala:
   - **Hostname:** `_github-pages-challenge-turaniha26.turanteam.tr` gibi bir ad,
   - **Value:** rastgele harf ve rakamlardan oluşan uzun bir kod.

---

## Adım 2: Cloudflare'e TXT kaydını ekle

1. `https://dash.cloudflare.com` adresine gir.
2. Alan adı listesinden **turanteam.tr**'ye tıkla.
3. Soldaki menüde **DNS** → **Records**.
4. Mavi **+ Add record** düğmesine bas ve kutuları şöyle doldur:

| Kutu | Ne yazılacak? | Dikkat |
|---|---|---|
| **Type** | `TXT` | Listeden seç |
| **Name** | `_github-pages-challenge-turaniha26` | GitHub'ın verdiği adın **`.turanteam.tr` kısmını sil**. Cloudflare onu kendisi ekler |
| **Content** | GitHub'ın verdiği uzun kod | Tırnak işareti ekleme, başında ve sonunda boşluk olmasın |
| **TTL** | `Auto` | Dokunma |
| **Comment** (isteğe bağlı) | `GitHub Pages alan adı doğrulaması, silme` | Sonra bakan anlasın diye |

5. **Save**'e bas. TXT kayıtlarında bulut (proxy) seçeneği yoktur, ona bakmana gerek yok.

✅ **Doğru yaptıysan** listede şu satır görünür:

| Type | Name | Content |
|---|---|---|
| TXT | _github-pages-challenge-turaniha26 | (uzun kod) |

---

## Adım 3: GitHub'da doğrula

1. GitHub'da açık bıraktığın sayfaya dön.
2. **Verify** düğmesine bas.
3. Sonuç:
   - ✅ **"Successfully verified"** → iş tamam. Adım 4'e geç.
   - ❌ Hata → 5–10 dakika bekleyip tekrar **Verify**'a bas.

---

## Adım 4: Claude'a haber ver

"H0 tamam" de. Claude:
- Cloudflare'deki TXT kaydını dışarıdan kontrol eder,
- görev listesinde H0'ı ✅ yapar,
- bu dosyayı `docs/archive/` klasörüne taşır.

---

## Sık görülen hatalar

| Gördüğün | Anlamı | Çözüm |
|---|---|---|
| Profil menüsünde **Pages** yok | Repo ayarlarındasın, hesap ayarlarında değil | Profil resmi → **Settings** (adres `github.com/settings/...` olmalı) |
| Verify → "Unable to verify" | Kayıt henüz yayılmadı ya da ad yanlış | 10 dk bekle. Cloudflare'de **Name** kutusunun sonunda `.turanteam.tr` kalmış mı? Kalmışsa ad iki kez eklenmiştir; sil ve tekrar yaz |
| Kodu kopyalarken kaybettin | | GitHub'da aynı sayfada domain'in yanındaki **Continue verifying** kodu tekrar gösterir |

## ⚠️ Asla yapma

- Bu TXT kaydını **silme**. Silinirse doğrulama bir süre sonra düşer.
- Mevcut kayıtlara (`preview`, `turanteam.tr`, `www`, `MX`) dokunma.
