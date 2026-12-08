# DNS ve Yayın Rehberi

> 🗄️ **Arşiv (7 Aralık 2026).** Bu rehberin görevleri (H1, H2, H3, H4, H5) tamamlandı; site `https://preview.turanteam.tr` adresinde yayında. Sadece kayıt için saklanıyor. İçindeki "Adım 0" (H0) ayrı rehberine taşındı ve o da tamamlandı: `docs/archive/GOREV-H0-ALAN-ADI-DOGRULAMA.md`. Hata tablosu, ileride aynı sorunlar çıkarsa hâlâ işe yarar.

Sitenin `preview.turanteam.tr` adresinde açılması için GitHub ve Cloudflare'de yapılacak ayarlar. Her ekran, her sekme ve her kutu tek tek anlatılır. Görev listesindeki H1, H3, H4 ve H5'e karşılık gelir.

**Kimin yapması gerekir?** GitHub'da repo yöneticisi (admin) olan biri ve Cloudflare hesabına erişimi olan biri.

**Ne kadar sürer?** Ayarlar 10 dakika. Sertifikanın çıkması birkaç dakikadan 1 saate kadar sürebilir.

---

## ⚠️ Önce şunu oku: hangi adres?

| Adres | Ne için? | Şimdi GitHub'a bağlanacak mı? |
|---|---|---|
| **`preview.turanteam.tr`** | Önizleme sitesi (1. faz) | ✅ **Evet, bunu bağlıyoruz** |
| `turanteam.tr` (çıplak alan adı) | Asıl site, 2. fazda kendi sunucumuza (VPS) gidecek | ❌ **Hayır, dokunma** |
| `www.turanteam.tr` | Asıl site | ❌ **Hayır, dokunma** |

GitHub'da **Custom domain** kutusuna `turanteam.tr` değil, **`preview.turanteam.tr`** yazılmalı.

Neden?
- `turanteam.tr` şu an Cloudflare üzerinden başka bir yere gidiyor. Onu GitHub'a çevirmek orada ne varsa bozabilir.
- Planımız, asıl adresi 2. fazda kendi sunucumuza bağlamak. `preview.` her zaman deneme adresi olarak kalacak.
- Repodaki `frontend/public/CNAME` dosyası da `preview.turanteam.tr` diyor. İkisi aynı olmalı.

> 🔧 **Şu an GitHub'da `turanteam.tr` kontrol ediliyorsa:** Adım 3'te o kutuyu silip `preview.turanteam.tr` yaz ve kaydet.

---

## Sıra

```
1. GitHub: Pages'i aç ──► 2. Cloudflare: preview kaydı ──► 3. GitHub: özel alan adı
      ──► 4. GitHub: yayını çalıştır ──► 5. GitHub: HTTPS'i zorunlu yap ──► 6. Claude'a haber ver
```

İsteğe bağlı ama önerilen: **Adım 0**, alan adını GitHub'da doğrulamak (en sonda anlatılıyor).

---

## Adım 1: GitHub Pages'i aç (H1)

1. Tarayıcıda repo'yu aç: `https://github.com/turaniha26/turanweb`
2. Üstteki sekmelerden en sağdaki **⚙️ Settings**'e tıkla. Görmüyorsan admin değilsin; admin olan birine yaptır.
3. Soldaki menüde **Code and automation** başlığının altında **Pages**'e tıkla.
4. **Build and deployment** bölümünde:

| Kutu | Ne seçilecek? |
|---|---|
| **Source** | Açılır listeden **GitHub Actions** |

5. GitHub altta hazır şablonlar önerebilir ("Static HTML", "Jekyll", "Vite" gibi). **Hiçbirine tıklama.** Bizim yayın dosyamız (`deploy-pages.yml`) zaten hazır.

✅ **Doğru yaptıysan:** Source kutusunda "GitHub Actions" yazar.

---

## Adım 2: Cloudflare'de `preview` kaydını oluştur (H3)

1. `https://dash.cloudflare.com` adresine gir ve giriş yap.
2. Hesabının ana ekranında alan adı listesinden **turanteam.tr**'ye tıkla.
3. Soldaki menüde **DNS** → **Records**'a tıkla.
4. Kayıt listesinde **Name** sütununda `preview` yazan bir satır var mı bak.

### 4a. `preview` satırı **yoksa** → yeni kayıt ekle

Mavi **+ Add record** düğmesine bas ve kutuları şöyle doldur:

| Kutu | Ne yazılacak / seçilecek | Açıklama |
|---|---|---|
| **Type** | `CNAME` | Listeden seç. "Bu adres başka bir adrese yönlensin" demek |
| **Name (required)** | `preview` | Sadece `preview` yaz. Sonuna `.turanteam.tr` ekleme, Cloudflare kendisi ekler |
| **Target (required)** | `turaniha26.github.io` | Sonunda `/` ya da `https://` olmasın. Repo adı da eklenmez |
| **Proxy status** | 🔘 Düğmeyi **kapat** → yanında **DNS only** ve **gri bulut** ☁️ görünmeli | **En önemli adım.** Turuncu bulut açık kalırsa site 525 hatası verir |
| **TTL** | `Auto` | Dokunma |
| **Comment** (isteğe bağlı) | `GitHub Pages önizleme` | Sonra bakan anlasın diye |

Sonra **Save**'e bas.

### 4b. `preview` satırı **varsa** → düzenle

Satırın sağındaki **Edit**'e bas. Kutuları yukarıdaki tablodaki gibi yap: Type `CNAME`, Target `turaniha26.github.io`, Proxy status **DNS only (gri bulut)**. Sonra **Save**.

Type `A` ise ve değiştirilemiyorsa: satırı **Delete** ile sil, sonra 4a'yı yap.

### ⚠️ Dokunma

| Kayıt | Neden? |
|---|---|
| `turanteam.tr` (Name sütununda `turanteam.tr` ya da `@`) | Asıl alan adı, şu an başka bir yere gidiyor |
| `www` | Asıl site |
| `*` (yıldız) | Varsa diğer alt adresleri yakalar; ayrı bir `preview` kaydı onun yerine geçer, silmeye gerek yok |
| `MX`, `TXT` kayıtları | E-posta ve doğrulama ayarları; silinirse e-posta bozulabilir |

✅ **Doğru yaptıysan** listede şu satır görünür:

| Type | Name | Content | Proxy status | TTL |
|---|---|---|---|---|
| CNAME | preview | turaniha26.github.io | ☁️ DNS only | Auto |

---

## Adım 3: GitHub'a özel alan adını yaz

1. GitHub → **Settings** → **Pages** (Adım 1'deki sayfa).
2. **Custom domain** bölümünde:

| Kutu | Ne yazılacak? |
|---|---|
| **Custom domain** | `preview.turanteam.tr` (başında `https://` yok, sonunda `/` yok) |

3. **Save**'e bas.
4. GitHub **"DNS check in progress"** yazar. Birkaç dakika bekle.
   - ✅ **"DNS check successful"** → devam.
   - ❌ **"DNS check unsuccessful"** ya da **"improperly configured"** → Adım 2'ye dön. Bulut gri mi? Target doğru mu? Sonra 5–10 dakika bekleyip sayfayı yenile.

---

## Adım 4: Yayını çalıştır (H4)

> ⚠️ **İki farklı "Actions" var, karıştırma:**
>
> | Nerede? | Ne görürsün? | Ne için? |
> |---|---|---|
> | **Repo'nun üst sekmeleri:** Code · Issues · Pull requests · **▶ Actions** · Projects · … | Soldaki listede iş akışları (**CI**, **Deploy preview to GitHub Pages**), ortada çalışma geçmişi | ✅ **Yayını burada çalıştırırsın** |
> | **⚙️ Settings → sol menü → Actions** | General · Runners · Policies · Policy insights · OIDC gibi alt sayfalar | Sadece izin ayarları. Yayın buradan çalıştırılmaz |
>
> Settings → Actions → **General** sayfasında yalnızca şunu kontrol et: **Actions permissions** = "Allow all actions and reusable workflows" (ya da GitHub'ın kendi action'larına izin veren bir seçenek). Diğer alt sayfalara (Runners, Policies, OIDC) dokunma.

**Yayın artık kendiliğinden çalışır.** `özgürünkurabiyedeposu` dalına her push'ta (README'deki bağlantılarla GitHub sitesinden yapılan her **Commit changes** dahil) site yeniden derlenip yayınlanır. Bir düğmeye basman gerekmez.

Kontrol etmek için:
1. Repo'nun üst sekmelerinden **▶ Actions**'a tıkla.
2. Soldaki listede **Deploy preview to GitHub Pages**'e tıkla.
3. En üstteki satır:
   - 🟡 sarı = çalışıyor,
   - ✅ yeşil = yayınlandı,
   - ❌ kırmızı = hata. Satıra tıkla, kırmızı adımı aç ve hatayı Claude'a gönder.

> ℹ️ **"Run workflow" düğmesi neden yok?** GitHub bu düğmeyi sadece **varsayılan daldaki** (`main`) iş akışları için gösterir. Bizim iş akışımız `özgürünkurabiyedeposu` dalında, bu yüzden düğme görünmez. Elle çalıştırmaya gerek de yok: **New workflow** ile yeni bir dosya oluşturma. Yeniden yayınlatmak istersen bu dalda herhangi bir dosyada küçük bir değişiklik yapıp kaydetmen yeterli.
>
> Ekip kararı (7 Aralık 2026): varsayılan dal `main` olarak kalacak, bu yüzden düğme görünmeyecek. Yayın her push'ta kendiliğinden çalışıyor.

---|---|
| **Use workflow from** | Branch: **`özgürünkurabiyedeposu`** (`main` değil!) |

4. Yeşil **Run workflow**'a bas.
5. 1–3 dakika bekle. Listede yeni bir satır çıkar:
   - 🟡 sarı = çalışıyor,
   - ✅ yeşil = yayınlandı,
   - ❌ kırmızı = hata. Satıra tıkla, kırmızı adımı aç ve hatayı Claude'a gönder.

---

## Adım 5: HTTPS'i zorunlu yap (H5)

1. GitHub → **Settings** → **Pages**.
2. **Enforce HTTPS** kutusunu işaretle.
   - Kutu gri ve tıklanamıyorsa sertifika henüz hazır değil. 15 dakika ile 1 saat arası bekle, sayfayı yenile.

✅ Tarayıcıda `https://preview.turanteam.tr` açılınca kilit simgesi 🔒 ve "Turan İHA Takımı" başlığı görünür.

---

## Adım 6: Claude'a haber ver

"Yayın tamam" de. Claude:
- bütün sayfaları canlı adreste kontrol eder,
- test raporunu (`docs/guide/TEST-RAPORU.md`) ve görev listesini günceller.

---

## Adım 0 (önerilen): Alan adını GitHub'da doğrula

Başkasının `preview.turanteam.tr`'yi kendi GitHub sitesine bağlamasını engeller. 5 dakika sürer.

1. GitHub'da sağ üstteki profil resmine tıkla → **Settings**. Bu, repo ayarları değil, **hesap** ayarlarıdır. Repo bir organizasyona aitse organizasyonun Settings sayfasına git.
2. Soldaki menüde **Code, planning, and automation** altında **Pages**.
3. **Verified domains** → **Add a domain** → `turanteam.tr` yaz → **Add domain**.
4. GitHub bir TXT kaydı gösterir. İki bilgiyi kopyala:
   - **Name:** `_github-pages-challenge-turaniha26` gibi bir ad,
   - **Value:** uzun bir kod.
5. Cloudflare → turanteam.tr → **DNS** → **Records** → **+ Add record**:

| Kutu | Ne yazılacak? |
|---|---|
| **Type** | `TXT` |
| **Name** | GitHub'ın verdiği ad, **`.turanteam.tr` kısmı olmadan** (örnek: `_github-pages-challenge-turaniha26`) |
| **Content** | GitHub'ın verdiği kod |
| **TTL** | `Auto` |

6. **Save**. GitHub'a dön → **Verify**. Hemen olmazsa 10 dakika sonra tekrar dene.

TXT kaydı silinmemeli; doğrulama onunla devam eder.

---

## Sık görülen hatalar

| Gördüğün | Anlamı | Çözüm |
|---|---|---|
| Actions'ta **"pages build and deployment"** adlı çalışmalar görünüyor | Pages kaynağı (Source) yanlışlıkla **Deploy from a branch** seçilmiş. Bu mod siteyi derlemez, repo dosyalarını olduğu gibi yayınlar | Adım 1: Source → **GitHub Actions** |
| Adreste site yerine **README yazıları** görünüyor ("Ne yapmak istiyorsun?" tablosu, başlıkta "turanweb") | GitHub, repo dosyalarını Jekyll ile sayfaya çevirip yayınlıyor; bizim derlenmiş siteyi değil. Source hâlâ **Deploy from a branch** | Adım 1: Source → **GitHub Actions**, sonra Adım 4 |
| **Run workflow** düğmesi görünmüyor | Düğme sadece varsayılan daldaki (`main`) iş akışlarında çıkar | Gerek yok: bu dala her push yayını başlatır (Adım 4) |
| Actions'ta adı dosya yolu olan (örnek `.github/workflows/main.yml`) kırmızı çalışma | **New workflow** ile boş bir dosya oluşturulmuş | Dosyayı sil; yayın için yeni dosya gerekmez |
| Actions'a girince **General, Runners, Policies, Policy insights, OIDC** görünüyor | Settings'in içindeki Actions ayar sayfasındasın | Repo'nun üst sekmelerindeki **▶ Actions**'a git (Adım 4) |
| `turaniha26.github.io` "Merhaba" yazıyor | O adres **ayrı bir repo** (`turaniha26.github.io` adlı kullanıcı sitesi), bizim siteyle ilgisi yok | Bir şey yapma. Bizim site `preview.turanteam.tr`'de açılacak |
| **Enforce HTTPS** gri; yanında "certificate has not yet been issued" yazıyor | Sertifika üretiliyor ya da ayar sayfası geç güncelleniyor. Sertifika çoğu zaman 1 saat içinde çıkar; GitHub en fazla 24 saat diyor | Sayfayı yenile (`F5`). 24 saatten uzun sürerse: Custom domain → **Remove** → aynı adresi yazıp **Save** (sertifika yeniden istenir) |
| Tarayıcı "Bağlantınız gizli değil" diyor | GitHub sertifikayı henüz çıkarmadı (şu an `*.github.io` sertifikası gösteriliyor) | Bekle; sonra Adım 5 (Enforce HTTPS) |
| `github.io` adresi `turanteam.tr`'ye yönleniyor | Custom domain kutusuna çıplak alan adı yazılmış | Adım 3: kutuya `preview.turanteam.tr` yaz |
| **Error 525** (Cloudflare sayfası) | Bulut hâlâ turuncu (proxy açık) | Adım 2: Proxy status → DNS only |
| **"DNS check unsuccessful"** | GitHub, `preview` kaydını kendine yönlenmiş göremiyor | Target `turaniha26.github.io` mı? Bulut gri mi? 10 dk bekle |
| **404 "There isn't a GitHub Pages site here"** | Yayın daha hiç çalışmamış ya da Custom domain farklı yazılmış | Adım 3 ve 4 |
| **"Branch is not allowed to deploy"** | Ortam ayarı izin vermiyor | Settings → Environments → `github-pages` → No restriction (bu yapıldı, H2 ✅) |
| **Enforce HTTPS** tıklanamıyor | Sertifika henüz çıkmadı | 1 saate kadar bekle |
| Site açılıyor ama eski görünüyor | Tarayıcı eski kopyayı gösteriyor | `Ctrl + Shift + R` ya da gizli pencere |
