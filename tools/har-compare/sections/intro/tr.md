## Sürüm öncesi ve sonrasında ağ trafiğini karşılaştırın

Aynı sayfayı yüklerken veya aynı işlemi yaparken nelerin değiştiğini görmek için iki HTTP Archive (HAR) çıktısını karşılaştırın. Bir dağıtım sonrasında eklenen istekleri veya yavaşlayan bir API çağrısını bulun. Yeni bir kaynağın ağ üzerinden aktarılan veri miktarını artırıp artırmadığını kontrol edin. Her iki kayıt da tarayıcınızda okunur.

## İki HAR dosyası kaydedin

1. Tarayıcınızın geliştirici araçlarını açıp **Ağ** paneline gidin. İstek listesini temizleyin ve sayfayı yeniden yükleyin veya ölçmek istediğiniz işlemi tekrarlayın.
2. Ağ günlüğünü HAR dosyası olarak dışa aktarın. Chrome’da temizlenmiş bir HAR dosyası almak için **Export HAR (sanitized)** seçeneğini kullanın.
3. Değişiklikten sonra aynı önbellek ve ağ hızı sınırlama ayarlarıyla kaydı tekrarlayın. İlk kaydı **Önce**, ikinci kaydı **Sonra** alanına yükleyin.

## Karşılaştırmayı nasıl okuyabilirsiniz?

İstekler HTTP yöntemi ve sorgu dizesi dâhil tam URL üzerinden eşleştirilir. Aynı istek birden fazla kez görünüyorsa iki kayıttaki ilk istekler birbiriyle, ardından ikinci istekler birbiriyle eşleştirilir. Bir kaynağın dosya adı veya sorgu dizesi değişirse eski istek kaldırılmış, yeni istek eklenmiş olarak görünür.

Her satırda istek süresi, yanıtta aktarılan veri miktarı ve HTTP durumunun önceki ve sonraki değerleri gösterilir. Sürenin 120 ms’den 340 ms’ye çıkması +220 ms olarak görünür. En çok yavaşlayan istekleri önce görmek için **Süredeki en büyük artış**, boyutu en çok büyüyen yanıtları bulmak için **Aktarım boyutundaki en büyük artış** seçeneğini kullanın. Araç, kayıtta varsa aktarım boyutunu kullanır. Bu değer yoksa kayıttaki yanıt üstbilgilerinin ve gövdesinin boyutlarını toplar. Kısa çizgi, değerin kaydedilmediğini veya isteğin ilgili kayıtta bulunmadığını gösterir.

İstekler eşzamanlı yürütülebilir. Aynı işlemin kayıtlarını karşılaştırın. Farkın nedeni önbellek, ağ koşulları veya arka plan trafiği olabilecekse kaydı tekrarlayın.
