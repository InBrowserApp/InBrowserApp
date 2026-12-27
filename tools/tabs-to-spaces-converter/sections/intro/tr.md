## Sekmeler boşluklara nasıl dönüştürülür?

Kodu yapıştırın ve sekme genişliğini düzenleyicinizle eşleştirin. **Yalnızca girinti** seçeneği her satırın başındaki boşluk ve sekmeleri ilk farklı karaktere kadar değiştirir. Yorum, metin ve veri alanlarının içindeki sekmeler korunur. Düz metin raporunda sütunlar arasındaki sekmeleri de dönüştürmek için seçeneği kapatın.

Sabit genişlikli yazı tipinde iki metin aynı görünebilir. Sonucun altından değişen sekme sayısını kontrol edin. Metni kopyalayın veya UTF-8 dosyası olarak indirin. Tarayıcı satır sonlarını LF biçimine getirir.

## Bir sekme neden dört boşluktan kısa olabilir?

Genişlik 4 iken sıfırdan sayıldığında sekme durakları 4, 8, 12 ve sonraki sütunlardadır. Sekme bir sonraki durağa ilerler. Örneklerde `→` bir sekmeyi, `·` bir boşluğu gösterir.

- `→item` yerine `····item` gelir.
- İki sütun zaten dolu olduğundan `··→item` da `····item` olur.
- Girinti sınırlaması kapalıyken `name→42` yerine `name····42` gelir. Sekme 4. sütundan 8. sütuna ilerler.

## Boşlukları yeniden sekmeye dönüştürme

Art arda gelen normal boşlukları kısaltmak için **Boşluktan sekmeye** seçeneğini kullanın. Genişlik 4 iken satır başındaki altı boşluk bir sekme ve iki boşluğa dönüşür. Sözcükler arasındaki tek boşluklar korunur. Yeniden açıldığında sütun konumları aynı kalır ancak sekme ve boşlukların dizilimi değişebilir.

Her Unicode kod noktası bir sütun sayılır. Terminal geniş karakterleri, emojileri ve birleşen işaretleri farklı gösterebilir. Girdi düz metin olarak işlenir. Sekmelerin özel anlam taşıyabileceği dizge sabitlerini, sekmeyle ayrılmış dosyaları ve Makefile komutlarını kaydetmeden önce kontrol edin.

[Görünmez karakterleri bulun](../unicode-invisible-character-checker/) veya metindeki [fazla boşlukları kaldırın](../remove-extra-spaces/).
