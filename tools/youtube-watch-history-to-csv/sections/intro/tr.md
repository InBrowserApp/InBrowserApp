## YouTube izleme geçmişini Excel’e aktarın

Google Takeout’ta YouTube ve YouTube Music’i seçip geçmişi dahil edin. Sıralaması daha kolay zaman damgaları için JSON seçin. Arşivi indirip açın. Geçmiş klasöründen `watch-history.json` veya `watch-history.html` dosyasını seçin. Dosya adı çevrilmiş olabilir. Arama geçmişini değil, izleme geçmişini kullanın.

Önizlemeyi kontrol edip CSV’yi indirin. Excel’e UTF-8 ve virgül ayırıcıyla içe aktarın. Özgün değerleri korumak için kimlik ve zaman sütunlarını metin olarak ayarlayın. Excel çalışma kitabı için [CSV’den XLSX’e dönüştürücüyü](../csv-to-xlsx-converter/) kullanın.

## Her satır neyi temsil eder?

Tanınan bir YouTube video bağlantısı olan her kayıt, dosya sırasına göre bir satır oluşturur. Bir videoyu üç kez izlediyseniz üç satır alırsınız. Tekrarlanan izlemeleri saymak için `video_id`, en sık görülen kanalları bulmak için `channel` alanına göre gruplayın. Bir geçmiş kaydı ne kadar süre izlediğinizi göstermez.

- `watched_at` dışa aktarılan zamanı korur. JSON genellikle UTC zaman damgası içerir. HTML yerel tarih ve saat dilimi gösterebilir.
- `video`, HTML’de bağlantılı başlığı veya JSON’da kaydedilen ve “İzlendi” gibi bir sözcük içerebilen etkinlik metnini korur. `video_url` bağlantıyı korur.
- `channel` ve `channel_url` yoksa boş kalır. Bazı kaldırılmış videolar dahil, kullanılabilir video bağlantısı olmayan kayıtlar atlanır.

## CSV’yi paylaşmadan önce

Dönüştürücü yerel çalışır ve bağlantıları hiç açmaz. Olası elektronik tablo formüllerinin başına kesme işareti ekler (`video_id = '-abcdefghij`). Başlıklar ve bağlantılar yine de özel ilgi alanlarınızı ortaya çıkarabilir. Paylaşmadan önce dosyayı [CSV düzenleyicide](../csv-editor/) inceleyin.
