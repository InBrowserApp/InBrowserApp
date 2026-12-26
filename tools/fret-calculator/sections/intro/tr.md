## Gitarın skala uzunluğu nasıl ölçülür?

Bir tel boyunca üst eşiğin perdelere bakan kenarından 12. perde telinin ortasına kadar ölçün. Bu mesafeyi ikiyle çarptığınızda nominal skala uzunluğunu elde edersiniz. Örneğin 12. perdeye kadar 325 mm ölçtüyseniz **skala uzunluğu 650 mm** olur. İki ölçüden birini milimetre veya inç olarak girebilirsiniz.

Perdeye bastığınızda tel biraz gerilir. Bunu telafi etmek için alt eşik çoğu zaman üst eşikten biraz daha uzağa yerleştirilir. Perde yerlerini belirlerken nominal skala uzunluğunu kullanın. Hesaplamada tüm teller için tek bir skala uzunluğu esas alınır ve oktav 12 eşit yarım sese bölünür. Alt eşik kompanzasyonu hesaplanmaz.

## Her perde üst eşikten ne kadar uzakta?

Skala uzunluğu `L` ve perde numarası `n` ise üst eşikten olan mesafe `L × (1 − 2^(−n/12))` formülüyle bulunur. Her oktavda telin titreşen kısmının uzunluğu yarıya iner. 650 mm skalada 12. perde üst eşikten 325 mm, 24. perde ise 487,5 mm uzaklıktadır.

İlk perde kanalının merkezi üst eşikten **36,482 mm**, ikinci kanalın merkezi ise **70,916 mm** uzaklıktadır. Aralarındaki mesafe **34,434 mm** olur. İlk aralık üst eşikten itibaren ölçülür.

## Perde kanallarını nasıl işaretlemeliyim?

Cetvelin sıfır noktasını üst eşikte sabit tutun. **Üst eşikten** sütunundaki ölçülerle her kanalın merkezini işaretleyin. Perde aralıklarını kontrol amacıyla kullanın. Yuvarlanmış aralıkları toplamak sonraki perdelerin yerini kaydırabilir. Burada her aralık, perde konumları yuvarlanmadan önce hesaplanır.

Tabloyu bir elektronik tabloya kopyalayabilir veya milimetre ve inç ölçülerini ayrı sütunlarda içeren bir CSV dosyası indirebilirsiniz. CSV dosyasında ondalık ayırıcı olarak nokta kullanılır. Kanalları açmadan önce ölçüleri klavye üzerinde kontrol edin.
