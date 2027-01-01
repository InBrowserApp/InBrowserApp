## Firefox oturum yedeği nasıl bulunur?

Firefox sekmeleriniz olmadan açılırsa önce **Geçmiş → Önceki oturumu geri yükle** seçeneğini deneyin. Yedeğiniz varsa ve mevcut pencerelerinizi korumak istiyorsanız kayıtlı adresleri yer imi olarak çıkarabilirsiniz. Araç seçtiğiniz dosyayı okur ve Firefox profilinizde değişiklik yapmaz.

Bilgisayarınızda Firefox’un adres çubuğuna `about:support` yazın ve profil klasörünü açın. `sessionstore-backups` klasöründe `recovery.jsonlz4`, `recovery.baklz4` ve `previous.jsonlz4` gibi dosyaları arayın. Firefox kapalıyken profil klasöründe `sessionstore.jsonlz4` dosyasını da bulabilirsiniz. Yeni oturumlar yedeklerin üzerine yazabileceğinden Firefox’u yeniden başlatmadan önce dosyaları güvenli bir yere kopyalayın.

## Hangi sekmeler kurtarılır?

Yedeklerden birinin kopyasını veya sıkıştırılmamış JSON biçimindeki bir Firefox oturumunu seçin. Önizlemede en fazla 20 sekme görünür. Kaydedilen her pencere için `Firefox 1` gibi numaralı bir klasör oluşturulur. Bir sekmede A, B ve C sayfalarını ziyaret edip B’ye geri döndüyseniz yalnızca B görünür. B sayfası iki sekmede açıksa iki yer imi oluşturulur.

Dışa aktarılan dosya HTTP ve HTTPS bağlantılarını sekme sırasıyla içerir. Tarayıcının dahili sayfaları, yerel dosyalar ve oturum açma bilgileri içeren URL’ler atlanır. Kapatılmış sekme ve pencereler, gizli pencereler ve her sekmenin geçmişindeki diğer sayfalar dahil edilmez. HTML dosyası sitelerdeki açık oturumları, formları veya sekme gruplarını geri yükleyemez.

## Kurtarılan sayfaları açma

`bookmarks.html` dosyasını indirin. Firefox’ta **Yer imlerini yönet → İçe aktarma ve yedekleme → Yer imlerini HTML’den içe aktar…** yolunu izleyin. İçe aktarma işlemi mevcut yer imlerine yenilerini ekler. İki kez içe aktarırsanız yinelenen kayıtlar oluşur. Sayfa başlıkları ve URL’ler kişisel bilgiler içerebileceğinden yedeği ve HTML dosyasını gizli tutun.

`bookmarkbackups` klasöründeki dosyalarda açık sekmeler yerine kayıtlı yer imleri bulunur. Bu dosyalar için [Firefox yer imlerini HTML’ye dönüştürme aracını](/tr/tools/firefox-bookmarks-to-html-converter/) kullanın. Kurtarılan bağlantıları bir elektronik tabloya aktarmak için indirdiğiniz HTML dosyasını [yer imlerini CSV’ye dönüştürme aracıyla](/tr/tools/bookmarks-to-csv-converter/) dönüştürün.
