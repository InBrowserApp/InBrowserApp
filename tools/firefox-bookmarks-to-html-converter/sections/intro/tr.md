## Firefox yer imi yedeği nerede bulunur?

Firefox'ta `about:support` adresini açın ve profil klasörünü bulun. `bookmarkbackups` klasörünü açın ve yer imleri kaybolmadan önceki bir tarihe ait `.jsonlz4` dosyasını kopyalayın. Kütüphaneden alınmış bir `.json` yedeğini de kullanabilirsiniz. Oturum kurtarma dosyası sekmeler içerir ve burada kullanılamaz.

## Tüm yedeği geri yüklemeden HTML'yi içe aktarın

Yedeği seçin, önizlemeyi kontrol edin ve HTML dosyasını indirin. Firefox'ta Yer imlerini yönet, ardından İçe aktar ve yedekle ve Yer imlerini HTML’den içe aktar seçeneklerini açın. [HTML içe aktarma](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) yer imleri ekler ve kopyalar oluşturabilir. [Yedeği geri yükleme](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) mevcut yer imlerinin yerini alır.

## HTML'nin içeriği

Önizlemede en fazla 20 yer imi görünür. HTML dosyasında başlıklar ve geçerli eklenme tarihleri de korunur.

Dönüştürücü HTTP ve HTTPS bağlantılarını, klasör sırasını ve yinelenen kayıtları korur. İç sorguları ve gömülü giriş bilgileri olan bağlantıları atlar. Etiketler, simgeler ve ayraçlar aktarılmaz. Dönüştürme bu tarayıcıda yapılır. URL'ler özel bilgiler içerebilir; iki dosyayı da güvende tutun.

Dışa aktarılan bağlantıları elektronik tabloda incelemek için [yer imlerini CSV'ye dönüştürücüyü](../bookmarks-to-csv-converter/) kullanın. Chromium profilleri için [Chrome ve Edge dönüştürücüyü](../chrome-bookmarks-to-html-converter/) kullanın.
