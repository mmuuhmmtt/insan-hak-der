# İnsan Hak-Der içerik paneli

Editörler `/panel/` üzerinden saha fotoğraflarını, blog yazılarını, slider görsellerini, hizmet kartlarını ve Hakkımızda içeriğini yönetir. İlk yayındaki fotoğraf hizmet detayının kapağıdır. **Sil** fotoğrafı galerilerden kaldırır. **Kaldırılan fotoğraflar** bölümünden geri yükleyebilirsiniz. `/admin/` kullanıcı yönetimi için kullanılabilir.

## Yerel kurulum

Repo kökünde Python 3.13 ile `python -m venv cms/.venv` çalıştırın ve `cms/.venv/Scripts/python.exe -m pip install -r cms/requirements.txt` ile bağımlılıkları kurun. `cms/start-local.ps1` geliştirme anahtarını üretir, veritabanını hazırlar, mevcut içerikleri aktarır ve paneli başlatır. Aktarma komutu, daha önce panele alınan içeriklerin sırasını ve yayın durumunu korur.

İlk yönetici hesabı için PowerShell'de `$env:CMS_SECRET_KEY = Get-Content cms/.secret-key -Raw` ve `cms/.venv/Scripts/python.exe cms/manage.py createsuperuser` komutlarını çalıştırın. Django yönetiminden editör eklerken **Personel durumu** seçeneğini işaretleyip **İçerik Editörü** grubunu atayın.

Panel `http://127.0.0.1:8000/panel/` adresinde, Next.js `http://127.0.0.1:3000/` adresinde çalışır. Yerel veri `cms/db.sqlite3`, yüklenen dosyalar `cms/media/` altında saklanır. Canlı kurulumda kalıcı veritabanı ve medya deposu yapılandırılmalıdır. Next.js tarafında `CMS_URL`, Django tarafında `CMS_SECRET_KEY`, `CMS_ALLOWED_HOSTS` ve `CMS_SITE_ORIGIN` ayarlanır. Yerel çalıştırma betiği geliştirme sunucusunu kullanır.
