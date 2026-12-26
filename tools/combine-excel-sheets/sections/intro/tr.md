## Excel sayfaları tek sayfada nasıl birleştirilir?

Bir XLSX çalışma kitabı açın ve birleştirilecek sekmeleri seçin. Satır sayılarını ve her sayfanın ilk kaydını kontrol edin. Satırların kaynağını izlemek isterseniz kaynak sayfa adlarını ekleyin ve çalışma kitabını indirin.

Satırlar özgün sekme sırasını izler. Yinelenen kayıtlar sonuçta kalır. Ayrı dosyaları önce birleştirmek için [Excel dosyalarını birleştirme](../merge-excel-files/) aracını, çalışma kitabını ayırmak için [Excel çalışma kitabı bölücüyü](../excel-workbook-splitter/) kullanın.

## Sütunlar farklıysa ne olur?

Her sayfanın ilk boş olmayan satırı başlıkları sağlar. Ocak’ta `ID, Item, Units`, Şubat’ta `Item, ID, Region` varsa sonuç `ID, Item, Units, Region` olur. Kimlikler aynı sütunda eşleşir ve eksik alanlar boş kalır. İsteğe bağlı `source_sheet` sütunu kaynak sekmeyi belirtir; ad çakışmasında bir son ek eklenir.

Her sekmede tek tablo ve benzersiz metin başlıkları kullanın. Baştaki ve sondaki boşluklar yok sayılır, ancak `SKU` ve `sku` farklı sütunlardır. Başlık öncesi satırları kaldırın, hücreleri ayırın ve adsız sütunları adlandırın. Boş satırlar atlanır. Toplamların kayıt olarak eklenmemesi için özet sekmelerinin seçimini kaldırın.

## İndirilen dosyaya ne kaydedilir?

Yeni XLSX değerleri ve sayı biçimlerini içerir. Formüller son kaydedilmiş sonuçlarına dönüşür. Sonuçlar eksik veya eskiyse önce Excel’de yeniden hesaplayıp kaydedin. Grafikler, stiller, yorumlar ve bağlantılar aktarılmaz.

Gizli sekmeler dışlanır. **Seçilen sayfalardaki gizli satır ve sütunlar görünür hale gelir.** Paylaşmadan önce sonucu kontrol edin. Çalışma kitabı tarayıcınızda yerel olarak işlenir.
