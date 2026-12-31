## Google Görevler’i Excel veya Google E-Tablolar’a aktarma

[Google Takeout](https://takeout.google.com/) sayfasında tüm ürünlerin seçimini kaldırın, Google Görevler’i seçin ve dışa aktarma işlemini başlatın. Arşivi indirip içeriğini çıkarın. Ardından Tasks klasöründeki `Tasks.json` dosyasını burada açın. Önizlemeyi kontrol edip CSV’yi indirin. Dönüştürme işlemi Google Hesabınıza erişilmeden tarayıcınızda yapılır.

## Listeler ve alt görevler satırlara nasıl aktarılır?

Her görev dosyadaki sırasına göre ayrı bir satıra yazılır. Örneğin “Salon ayırt” görevi “Atölye planla” görevinin alt görevi ise ikisi de tabloda görünür. Alt görevin satırında `Parent task` sütununda “Atölye planla” yazar. Dönüştürücü üst görevin kimliğini aynı listede arar. Üst görev bulunamazsa veya kimliği birden fazla görevle eşleşirse başlık boş kalır ancak üst görev kimliği yine de aktarılır.

CSV’de sütun başlıkları İngilizcedir. `needsAction` ve `completed` gibi durum kodları korunur. Tamamlanmış görevlerin yanı sıra dosyada bulunan silinmiş veya gizlenmiş görevler de aktarılır. Silinmiş ve gizlenmiş görevleri hariç tutmak için `Deleted` ve `Hidden` sütunlarını filtreleyin. Başlığı, notu ve kimliği bulunmayan kayıtlar atlanır.

## Son tarihler ve planlanan başlangıç saatleri

Son tarih ile planlanan başlangıç farklı olabilir. CSV’de `Due` ve `Scheduled start` ayrı sütunlarda tutulur. Güncel olarak işaretlenmiş bir başlangıç varsa o, yoksa mevcut ilk başlangıç kullanılır. Tarihlerin özgün saat dilimleri korunur. Dosya, dışa aktarma anındaki verileri yansıtır ve yinelenen hatırlatıcıları yeniden oluşturmaz.

CSV’yi UTF-8 kodlamasıyla içe aktarın. Otomatik değişiklikleri önlemek için kimlik ve tarih sütunlarının biçimini metin olarak ayarlayın. Formül olarak yorumlanabilecek değerlerin başına tek tırnak eklenir. Paylaşmadan önce özel notlarınızı [CSV düzenleyicide](/tr/tools/csv-editor/) kontrol edin veya bir Excel çalışma kitabı oluşturmak için [CSV’yi XLSX’e dönüştürün](/tr/tools/csv-to-xlsx-converter/).
