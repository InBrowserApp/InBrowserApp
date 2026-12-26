## Tekrarlanan CSS arka planı nasıl oluşturulur?

Bir desen seçin ve aralığı ayarlayın. Noktalar için çapı, ızgara veya şeritler için çizgi kalınlığını değiştirin. Renk örneklerini kullanın veya hex renkleri yapıştırın. CSS kodunu kopyalayıp bildirimi `.card { … }` gibi bir kuralın içine yerleştirin.

Örneğin Izgara seçip aralığı 24 px, çizgi kalınlığını 1 px yapın. Sonuç, her iki yönde 24 CSS pikselinde bir çizgi bulunan kareli kâğıda benzer. Aralığı iki katına, 48 px değerine çıkarmak çizgilerin kalınlığını değiştirmez.

## Desenler nasıl tekrarlanır?

Radyal gradyan bir nokta oluşturur. Kaydırılmış noktalar, birbirine göre ötelenmiş iki katman kullanır. Birbirine dik iki doğrusal gradyan ızgara oluşturur. Şeritler gradyan ekseni boyunca tekrarlandığından açıyı değiştirmek şeritlerin yönünü de değiştirir. Dama deseni dört çeyrekten oluşan konik gradyan kullanır. Her iki rengin tekrarlanması için 16 px kareye 32 × 32 px boyutunda bir döşeme gerekir.

Tarayıcı bu desenleri bir görsel indirmeden çizer. `background` kısa gösterimi, aynı öğedeki önceki arka plan ayarlarının yerini alır. Kesintisiz bir renk geçişi için [CSS gradyan oluşturucuyu](../css-gradient-generator/) deneyin.

## Deseni bir fotoğrafın üzerine yerleştirebilir miyim?

Boşlukların şeffaf kalması için şeffaf arka planı seçin. Önizleme deseni açık ve koyu yüzeyler üzerinde gösterir. CSS koduna yalnızca desen eklenir. Mevcut fotoğrafı korumak için deseni fotoğrafın üzerindeki ayrı bir katman öğesine yerleştirin.

Marka rengiyle eşleştirmek için [renk seçiciyi](../color-picker/) kullanın. Desen üzerindeki metin için her iki renkle de [kontrastı kontrol edin](../color-contrast-checker/). Renklerden biri metin rengine çok yakınsa metnin arkasındaki düz renkli bir alan yardımcı olabilir.
