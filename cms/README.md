# İnsan Hak-Der içerik paneli

Editörler `/panel/` üzerinden saha fotoğraflarını, blog yazılarını, slider görsellerini, hizmet kartlarını ve Hakkımızda içeriğini yönetir. İlk yayındaki fotoğraf hizmet detayının kapağıdır. **Sil** fotoğrafı galerilerden kaldırır. **Kaldırılan fotoğraflar** bölümünden geri yükleyebilirsiniz. `/admin/` kullanıcı yönetimi için kullanılabilir.

## Yerel kurulum

Repo kökünde Python 3.13 ile `python -m venv cms/.venv` çalıştırın ve `cms/.venv/Scripts/python.exe -m pip install -r cms/requirements.txt` ile bağımlılıkları kurun. `cms/start-local.ps1` geliştirme anahtarını üretir, veritabanını hazırlar, mevcut içerikleri aktarır ve paneli başlatır. Aktarma komutu, daha önce panele alınan içeriklerin sırasını ve yayın durumunu korur.

İlk yönetici hesabı için PowerShell'de `$env:CMS_SECRET_KEY = Get-Content cms/.secret-key -Raw` ve `cms/.venv/Scripts/python.exe cms/manage.py createsuperuser` komutlarını çalıştırın. Django yönetiminden editör eklerken **Personel durumu** seçeneğini işaretleyip **İçerik Editörü** grubunu atayın.

Panel `http://127.0.0.1:8000/panel/` adresinde, Next.js `http://127.0.0.1:3000/` adresinde çalışır. Yerel veri `cms/db.sqlite3`, yüklenen dosyalar `cms/media/` altında saklanır. Canlı kurulumda kalıcı veritabanı ve medya deposu yapılandırılmalıdır. Next.js tarafında `CMS_URL`, Django tarafında `CMS_SECRET_KEY`, `CMS_ALLOWED_HOSTS` ve `CMS_SITE_ORIGIN` ayarlanır. Yerel çalıştırma betiği geliştirme sunucusunu kullanır.

## VPS kurulumu

Linux sunucuda `requirements-production.txt` bağımlılıklarını kurun. Üretim ortamında `CMS_DATA_DIR` değerini sürüm klasörünün dışında, Django servisinin yazabildiği kalıcı bir dizine ayarlayın. SQLite veritabanı bu dizinde, yüklemeler ise bu dizinin `media/` alt dizininde tutulur. Yerel paneldeki düzenlemeleri taşımak için tutarlı bir SQLite yedeğini ve medya dosyalarını aynı dizin yapısıyla sunucuya kopyalayın. Canlı verinin üzerine yazmadan önce mevcut veriyi yedekleyin.

`CMS_SECRET_KEY` için yeni bir gizli anahtar oluşturun. `CMS_ALLOWED_HOSTS` değerine panelin alan adını, `CMS_SITE_ORIGIN` değerine `https://www.insanhakder.org` adresini yazın. HTTPS sonlandıran ters vekil `X-Forwarded-Proto` başlığını kendisi ayarlıyorsa `CMS_BEHIND_HTTPS_PROXY=1` kullanın. Gunicorn'u yalnızca yerel arayüze bağlayın. Ters vekilde `/cms-media/` isteklerini kalıcı `media/` dizininden sunun. Django'nun statik dosyalarını WhiteNoise sunar.

`cms/` dizininden `python manage.py migrate`, `python manage.py import_content` ve `python manage.py collectstatic --noinput` komutlarını çalıştırın. Ardından `gunicorn --bind 127.0.0.1:8000 wsgi:application` komutunu bir sistem servisi olarak çalıştırın. `import_content` repodaki saha fotoğraflarını kullanır, bu nedenle sunucuya proje kökünü kurun.

Panel ve `/api/site-content/` HTTPS üzerinden çalışınca Vercel'in Production ortamına panel kök adresini `CMS_URL` olarak ekleyip yeni dağıtım başlatın. Son olarak panelden yapılan bir düzenlemenin ve yüklenen bir fotoğrafın canlı sitede göründüğünü doğrulayın.
