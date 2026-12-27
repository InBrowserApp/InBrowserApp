## Tarayıcı yer imleri elektronik tabloya nasıl aktarılır?

Chrome'da Yer İmi Yöneticisi'ni açıp menüsünden **Yer imlerini dışa aktar** seçeneğini seçin. Edge'de Sık Kullanılanlar'ı açıp **Sık kullanılanları dışa aktar** seçeneğini seçin. Firefox'ta yer imleri kütüphanesini açın ve yer imlerini HTML'ye aktarmak için **İçe Aktar ve Yedekle** menüsünü kullanın. Firefox JSON yedeği yerine HTML seçin.

UTF-8 HTML dosyasını buraya bırakın, önizlemeyi kontrol edin ve CSV'yi indirin. Klasöre göre sıralamak veya tekrarlanan URL'leri bulmak için Excel, Numbers ya da Google Sheets'te açın. Dönüştürücü, kaydedilen sayfaları ziyaret etmeden veya simgeleri yüklemeden dosyayı yerel olarak okur. CSV özel bağlantılar içerebilir; paylaşmadan önce kontrol edin.

## CSV neler içerir?

Her web yer imi özgün sırasıyla bir satır alır. Başlıklar `URL`, `Title`, `Folder` ve `AddedUTC` şeklindedir. Örneğin Work içindeki Standards klasöründeki bir yer iminin yolu `Work/Standards` olur. En üst düzey bağlantıların klasörü boştur. Başlıklar aynı olsa bile yinelenen adresler dosyada kalır.

Klasör adlarında `/` yerine `~1`, `~` yerine `~0` yazılır. Yer imi oluşturucu, eklenen `FolderEncoding` sütununu kullanarak özgün karakterleri geri yükler.

Dönüştürücü `ADD_DATE` değerini Unix saniyesi olarak okur ve varsa UTC zaman damgası yazar. Eksik tarihler boş kalır. Elektronik tablo formülü başlatabilecek başlık ve yolların önüne kesme işareti eklenir.

## Hangi girişler atlanır?

Dönüştürücü, içine oturum açma bilgileri gömülmemiş HTTP ve HTTPS bağlantılarını kabul eder. Bookmarklet'leri, yerel dosyaları ve tarayıcı ayar sayfalarını atlar. Boş klasörler ve ayırıcılar satır oluşturmaz. Dosya sınırı 20 MiB'tır. Uzun ve yinelenen yollara sahip büyük dışa aktarımlar çıktı sınırını da aşabilir.

Tablonuzu düzenledikten sonra tarayıcıya aktarılacak dosyayı yeniden oluşturmak için [Yer İmleri HTML Oluşturucuyu](/tr/tools/bookmarks-html-generator/) kullanın. Normal bir web sayfasından bağlantı toplamak için [HTML Bağlantı Çıkarıcıyı](/tr/tools/html-link-extractor/) kullanın.
