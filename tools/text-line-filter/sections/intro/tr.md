## Metin içeren satırlar nasıl tutulur veya kaldırılır?

Bir günlük, sipariş kimlikleri sütunu veya yol listesi yapıştırın. Aranacak metni girin ve eşleşen satırları çıkarmak için **Tut**, dışlamak için **Kaldır** seçin. Orijinal metin değişmez. Filtrelenmiş satırları kopyalayın veya UTF-8 metin dosyası olarak kaydedin.

Örneğin bu üç satırda `error` arayın.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Varsayılan arama son iki satırı tutar; çünkü `error`, `errors` içinde de geçer. Yalnızca zaman aşımı satırını tutmak için **Büyük/küçük harfe duyarlı** seçeneği açıkken `ERROR` arayın.

## Satırın başlangıcını veya sonunu eşleştirme

Yorum satırlarını kaldırmak için **Kaldır** ve **Şununla başlar** seçeneklerini seçip `#` girin. `#` öncesindeki boşluk eşleşmeyi engeller. PDF yollarını tutmak için **Tut** ve **Şununla biter** seçeneklerini seçip `.pdf` girin. Nokta gerçek bir noktadır ve uzantıdan sonraki boşluk sonucu etkiler.

Filtre seçilen satırların sırasını, boşluklarını ve tekrarlarını korur. Boş satırlar sayılır; ancak sondaki satır sonu yeni bir satır eklemez. Tekrarları kaldırmak veya sonucu sıralamak için [Metin Satırı Sıralayıcı](/tr/tools/text-line-sorter/) aracını kullanın.
