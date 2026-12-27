## Bir değer listesinden Gini katsayısı nasıl hesaplanır?

Sıfırlar dâhil her bir negatif olmayan gözlemi bir kez girin. Tablonuzda her değerin kaç kez tekrarlandığı zaten yazıyorsa “Değerler ve frekanslar” seçeneğini kullanın. Örneğin `10;2` satırı, her biri 10 değerinde iki gözlemi temsil eder. Frekans 0 ise gözlem eklenmez. İlk sütuna grup toplamı yerine tek gözlemin değerini yazın.

Örnekte 0, 10, 10, 20 ve 60 değerlerinin toplamı 100'dür. 0 ile 1 arasındaki ölçekte **Gini katsayısı 0,52** ve 0 ile 100 arasındaki ölçekte Gini endeksi 52'dir. Tüm değerleri aynı pozitif sayıyla çarpmak iki sonucu da değiştirmez.

## Lorenz eğrisi ve yüzde 10'luk grupların payları nasıl okunur?

Yatay eksen, küçükten büyüğe sıralanan gözlemlerin birikimli payını gösterir. Dikey eksen bu gözlemlerin toplam değerden aldığı payı gösterir. Örnekte alt %40 toplamın %10'unu, üst %20 ise %60'ını alır. Eğri köşegenin ne kadar altında kalırsa değerler o kadar az sayıda gözlemde yoğunlaşır.

Her grup gözlemlerin onda birini kapsar. Beş gözlemde yarı noktası üçüncü gözlemin ortasına denk gelir. Bu nedenle üçüncü değerin yarısı da hesaba katıldığında alt yarının toplam içindeki payı **%15** olur. CSV dosyası orijinden başlayarak her farklı değer için eğrinin koordinatlarını içerir.

## Her şey tek kişiye aitken Gini katsayısı neden 1'den küçüktür?

Hesaplayıcı ana kütle formülünü kullanır. Lorenz eğrisinin altında kalan alanın iki katını 1'den çıkarır. Eşit ağırlıklı n gözlemden oluşan sonlu bir kümede en yüksek değer `(n − 1) / n` olur. Beş gözlemin dördü sıfır, biri pozitifse sonuç 0,8'dir. Küçük örneklem düzeltmesi uygulanmaz.

Birbirine eşit pozitif değerler 0 sonucunu verir. Tüm değerler sıfırsa paylar tanımsızdır. Negatif değerler bu hesabın kapsamı dışındadır. Bunları gidermek için tüm değerlere bir sabit eklemek sonucu değiştirir. Gelir karşılaştırmalarında aynı dönemi, nüfus grubunu ve gelir tanımını kullanın.
