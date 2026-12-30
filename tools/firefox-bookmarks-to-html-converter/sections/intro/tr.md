## Firefox yer imi yedeğini bulun

Firefox profili hâlâ sizdeyse `about:support` sayfasını ve profil klasörünü açın. `bookmarkbackups` içinde `bookmarks-2026-04-15_120_example.jsonlz4` gibi bir dosya bulun ve başlamadan önce kopyalayın. Elle alınmış `.json` yer imi yedeği de çalışır. `recovery.jsonlz4` gibi bir oturum dosyası sekmeler içerir ve burada kullanılamaz.

## Dönüştürün ve içe aktarın

Yedeği seçin veya bırakın, sayıyı ve önizlemeyi kontrol edip HTML dosyasını indirin. Önizleme en fazla 20 bağlantı gösterir; desteklenen tüm bağlantılar, kopyalar ve klasör hiyerarşisi dosyaya dahil edilir.

Firefox’ta **Yer imlerini yönet → İçe aktarma ve yedekleme → Yer imlerini HTML’den içe aktar** yolunu açın. [HTML içe aktarma](https://support.mozilla.org/tr/kb/import-bookmarks-html-file) yer imlerini ekler; [Geri yükleme](https://support.mozilla.org/tr/kb/restore-bookmarks-from-backup-or-move-them) mevcut koleksiyonun üzerine yazar. İki kez içe aktarmak kopyalar oluşturabilir. HTML dosyasını Chrome veya Edge’e de aktarabilirsiniz.

## İçerik ve gizlilik

Klasör sırası, başlıklar, HTTP ve HTTPS adresleri ve geçerli oluşturulma tarihleri korunur. Ayraçlar, dahili aramalar, diğer URL şemaları ve gömülü giriş bilgileri içeren bağlantılar atlanır; etiketler, anahtar sözcükler ve simgeler eklenmez. İşlem yerel olarak yapılır. Her iki dosyayı da gizli tutun: adresler kişisel bilgiler veya erişim belirteçleri içerebilir.

Bir elektronik tablo için indirdiğiniz HTML ile [Yer imlerini CSV’ye dönüştürme](../bookmarks-to-csv-converter/) aracını kullanın. Chromium profilindeki `Bookmarks` veya `Bookmarks.bak` dosyaları için [Chrome yer imlerini HTML’ye dönüştürme](../chrome-bookmarks-to-html-converter/) aracını kullanın.
