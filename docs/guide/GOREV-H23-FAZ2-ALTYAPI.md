# Görev H23: 2. faz altyapısı, karar listesi

2. fazda (yönetici paneli, giriş, içerik düzenleme) ve 3. fazda (üye uygulamaları) sitenin bir **sunucuya** ihtiyacı var. Bu belge neyin gerektiğini ve ekibin hangi kararları vermesi gerektiğini anlatır. Kararlar verilince sonuçlar `docs/system/ARCHITECTURE.md` § 8'e yazılır ve bu dosya `docs/archive/` klasörüne taşınır.

**Sorumlu:** R1 Özgür Kağan Üstün (danışman öğretmenle birlikte) · **Durum:** ⏸ **askıda** (2026-12-09): VPS konusu ekipte konuşulacak; o netleşene kadar 2. faz işi yapılmaz · **Tarih:** 2026-12-09

---

## 1. Bugün ne var? (dışarıdan bakılarak tespit edildi)

| Adres | Nerede çalışıyor | Not |
|---|---|---|
| `preview.turanteam.tr` | GitHub Pages | 1. faz sitesi; kontrollerden geçen her push'ta güncelleniyor |
| `git.turanteam.tr` | Kendi sunucumuz, web sunucusu **Caddy** | Cloudflare'den geçmiyor (DNS only) |
| `planka.turanteam.tr` | Cloudflare arkasında (proxy açık) | Hangi makinede olduğu dışarıdan görünmüyor |
| `turanteam.tr` (ana adres) | Cloudflare arkasında | Şu anki içeriği 2. faz bitene kadar korunur |

Bu tablo şunu gösteriyor: ekibin **zaten bir sunucusu var** ve üstünde Caddy çalışıyor. İlk ve en önemli karar, panelin bu sunucuya mı, yoksa yeni bir sunucuya mı kurulacağı.

❓ **R1'e soru:** ARCHITECTURE § 8'de 2. faz için yazılı olan sunucu bu makine mi, yoksa başka bir makine mi? Cevabı, K1 kararıyla birlikte yaz.

## 2. 2. fazın ihtiyaç listesi

Mimari kararlar zaten verildi (ARCHITECTURE § 2): Node 24 + Express 5, PostgreSQL + Prisma, sunucu tarafında oturum, Docker. Bu kararları çalıştırmak için şunlar gerekiyor:

| # | Parça | Ne işe yarar | En az gereksinim |
|---|---|---|---|
| 1 | **Sunucu** | Her şeyin çalıştığı makine | 2 vCPU, 4 GB RAM, 40 GB disk, Ubuntu 24.04, Docker |
| 2 | **Ters vekil (reverse proxy)** | Gelen isteği siteye ya da `/api`'ye yönlendirir; HTTPS sertifikası | Mevcut **Caddy** kullanılabilir (nginx yerine) |
| 3 | **Backend kapsayıcısı** | Express API: giriş, panel, içerik | ~150–250 MB RAM |
| 4 | **PostgreSQL kapsayıcısı** | Üyeler, içerik, oturumlar | ~200–400 MB RAM; Planka'nın veritabanından **ayrı** |
| 5 | **Medya klasörü** | Panelden yüklenen fotoğraflar | Başta 5–10 GB; video YouTube'da kalır |
| 6 | **Yedekleme** | Her gece veritabanı + medya yedeği | **Sunucunun dışında** bir yer (aşağıda karar 5) |
| 7 | **Otomatik yayın** | GitHub'a push → sunucu güncellenir | SSH anahtarı (GitHub Secrets'ta) ya da sunucuda çalışan bir "runner" |
| 8 | **Gizli bilgiler** | Veritabanı şifresi, oturum anahtarı, Planka token'ı | Sadece sunucudaki `.env` dosyasında; repoda **asla** |
| 9 | **Planka erişimi** | Panelde görevleri göstermek (sadece okuma) | Planka'da salt-okunur bir hesap + token (H24) |
| 10 | **Takip** | Site çökerse haberimiz olsun | Ücretsiz bir uptime kontrolü + Docker kayıtları |
| 11 | **E-posta** | — | **Gerekmiyor:** davetler tek kullanımlık bağlantıyla yapılıyor (karar 10) |

**Toplam kaynak:** Bizim eklediğimiz parçalar (3 + 4) yaklaşık **0,5–0,7 GB RAM** kullanır. Mevcut sunucuda Git (ve belki Planka) da çalıştığı için o makinede **en az 4 GB RAM** olmalı.

## 3. Verilmesi gereken kararlar

Her kararın yanında **önerim** var. "Neden" sütunu, bu öneriyi seçmenin gerekçesidir.

| # | Karar | Seçenekler | Öneri | Neden |
|---|---|---|---|---|
| **K1** | Panel hangi sunucuda çalışsın? | a) Mevcut sunucu (Git orada, belki Planka da) · b) yeni bir VPS | **a**, sunucuda en az 4 GB RAM ve 20 GB boş disk varsa | Ek maliyet yok, Caddy hazır, tek makineyi yönetmek daha kolay. RAM yetmiyorsa **b** |
| **K2** | Ters vekil | a) Mevcut Caddy · b) nginx | **a** | Caddy zaten çalışıyor ve HTTPS sertifikasını kendisi alıyor. ARCHITECTURE'daki "nginx" kelimesi "Caddy" olarak güncellenir |
| **K3** | Cloudflare | a) Proxy açık (turuncu bulut) · b) DNS only | **a**, SSL modu **Full (strict)** | Sunucunun IP'si gizlenir, saldırılara karşı koruma ve önbellek kazanılır. Caddy, Cloudflare'in arkasında sorunsuz çalışır |
| **K4** | Adresler | Ana site, API ve panel nerede olacak? | `turanteam.tr` (site + `/api` + `/panel`); `preview.` GitHub Pages'te deneme sitesi olarak kalır | Tek adres olunca giriş çerezi basit kalır (aynı alan adı) |
| **K5** | Yedekler nereye? | a) Okulun/kulübün Google Drive'ı (rclone ile) · b) Ucuz nesne depolama (S3 uyumlu) · c) Başka bir sunucu | **a** ya da **b** | Yedek sunucunun içinde durursa sunucuyla birlikte kaybolur. Her gece yedek al, 14 gün sakla, ayda bir geri yüklemeyi dene |
| **K6** | Yayın nasıl olsun? | a) GitHub Actions → SSH ile sunucuya · b) Sunucuda self-hosted runner · c) Elle | **a** | Repo GitHub'da (karar 17), basit ve kayıtlı. Sadece bu iş için ayrı, yetkisi kısıtlı bir `deploy` kullanıcısı açılır |
| **K7** | Kişisel veriler nerede saklanacak (KVKK)? | Sunucunun bulunduğu ülke | Danışman öğretmen karar verir (H37) | Üyeler reşit değil. Veri Türkiye dışında saklanacaksa ek izin gerekebilir. **Sunucunun hangi ülkede olduğunu öğrenin** |
| **K8** | Sunucuya kimler erişebilir? | — | Sadece R1 (+ gerekirse R2), SSH anahtarıyla; şifreyle giriş kapalı | Az kişi = az risk |
| **K9** | Panelde ilk kimler olacak? | — | 1 yönetici (R1) + danışman öğretmen; diğerleri davetle | H47 ve H36 ile birlikte |
| **K10** | Ana sayfa 3D mi olsun? (açık karar: ARCHITECTURE § 2, karar 14) | a) Video kalsın · b) Gerçek 3D model | **a**, 2. fazda değiştirme | 3D sayfayı ağırlaştırır ve 2. fazın asıl işi değil. Sonraya bırakılabilir |

## 4. R1'in sunucudan bakması gerekenler (K1 için)

Sunucuya bağlanıp şu komutları çalıştır ve çıktıları Claude'a gönder (içinde şifre yok). Çıktıları repoya ya da herkese açık bir yere koyma:

```bash
nproc                      # işlemci sayısı
free -h                    # RAM
df -h /                    # disk
docker --version; docker ps --format '{{.Names}}\t{{.Image}}'   # çalışan kapsayıcılar
caddy version              # Caddy sürümü
cat /etc/os-release | head -3
```

Sunucunun nerede olduğunu (firma, ülke) da yaz; K7 için gerekli.

## 5. Kararlardan sonra yapılacaklar (sırayla)

1. **R1:** K1–K10 kararlarını Claude'a yazar. Claude ARCHITECTURE § 8'i ve bu belgeyi günceller.
2. **Claude:** Yerelde (bilgisayarda) çalışan backend ve veritabanını kurar. ROADMAP adımları 5.1 ve 5.2 sunucu beklemeden yapılabilir.
3. **R1:** Sunucuda `deploy` kullanıcısını açar ve SSH anahtarını GitHub Secrets'a ekler (H23).
4. **Claude:** `docker-compose.yml`, Caddy ayarı ve yayın iş akışını hazırlar (adım 5.3). R1 ilk kurulumu birlikte yapar.
5. **İlk yönetici hesabı** (H47), Planka bağlantısı (H24, 5.8) ve yedek testi (5.9) yapılır.
6. **En son:** `turanteam.tr` sunucuya yönlendirilir (H25).

## 6. Limitasyonlar

| Yapılmayacak | Neden |
|---|---|
| ❌ Şifre, token ya da `.env` içeriğini repoya, sohbete ya da ekran görüntüsüne koymak | Repo herkese açık |
| ❌ Planka'nın veritabanını panelle paylaşmak | Karar 8: ayrı veritabanı; Planka güncellemesi bizi bozmasın |
| ❌ Mevcut Git ve Planka kapsayıcılarına dokunmak | Ekibin çalışan araçları; kurulum sadece ekleme yapar |
| ❌ Yedek testi yapılmadan ana adresi sunucuya yönlendirmek | Geri yüklenmemiş yedek, yedek sayılmaz |
| ❌ Üyelerin telefon numarası ya da adresini tutmak | KVKK; reşit olmayan öğrenciler |
