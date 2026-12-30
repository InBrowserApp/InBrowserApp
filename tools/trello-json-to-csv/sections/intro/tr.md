## Trello panosu CSV olarak nasıl dışa aktarılır?

Trello'da pano menüsünü açın, **Yazdır, dışa aktar ve paylaş** seçeneğini seçin ve JSON olarak dışa aktarın. Dosyayı kaydedip burada açın. Önizlemeyi kontrol edin ve CSV dosyasını indirin. Çalışma alanı ZIP dosyanız varsa önce bir panonun JSON dosyasını çıkarın.

[Trello dışa aktarma rehberi](https://support.atlassian.com/trello/docs/exporting-data-from-trello/), pano üyelerinin JSON dışa aktarabileceğini açıklar. Trello'nun yerleşik CSV dışa aktarımı Premium çalışma alanı gerektirir. Bu dönüştürücü hesabınıza bağlanmadan dosyayı yerel olarak okur.

## Her satır ne içerir?

Her satır, dosya sırasındaki bir kartı temsil eder. Örneğin İnceleme listesindeki Ana ve Sam'e atanmış bir kart tek satırda kalır. Üye adları noktalı virgülle ayrılarak bir hücreyi paylaşır. Listeler ve üyeler kimliğe göre eşleştirilir. Eşleşmeyen kimlik görünür kalır. Adsız etiketlerde varsa renk kullanılır.

CSV İngilizce sütun başlıkları kullanır. Açıklamalar, kart kimlikleri, bağlantılar, başlangıç ve bitiş tarihleri, bitiş tarihinin tamamlanma durumu ve son etkinlik dahil edilir. Tarihler özgün zaman dilimini korur. Arşivlenmiş kartlar dahildir. Arşivlenmiş kartları ve arşivlenmiş listelerdeki kartları dışlamak için `Card archived` ve `List archived` sütunlarını ayrı ayrı filtreleyin.

## Elektronik tabloyu paylaşmadan önce

Kullanılabilir adı olmayan kartlar atlanır. Yorumlar, ekler, özel alanlar ve kontrol listesi öğeleri dahil edilmez. CSV raporlama içindir ve panoyu geri yükleyemez. Elektronik tablo formülü olarak okunabilecek metnin başına kesme işareti eklenir.

Paylaşmadan önce özel açıklamaları ve üye adlarını [CSV düzenleyicide](../csv-editor/) kontrol edin veya [hassas sütunları kaldırın](../csv-column-redactor/). Excel çalışma kitabı oluşturmak için [CSV'yi XLSX'e dönüştürün](../csv-to-xlsx-converter/).
