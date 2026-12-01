## Standart sapma ve yüzdelikleri hesaplama

Gözlem listenizi **Veri kümesi** alanına yapıştırın. Bir elektronik tablo sütunundan kopyalarken binlik ayraçları korumak için her satıra bir değer yazın. Binlik ayraç içermeyen bir listede değerleri boşlukla veya noktalı virgülle ayırın. Negatif değerlerin başındaki eksi işaretini koruyun. **Örneklem** veya **Evren** seçeneğini seçip 0 ile 100 arasında bir yüzdelik girin.

Örneğin `2`, `4`, `6`, `8` ve `10` değerlerini girin. Ortalama ve medyan `6` olur. Örneklem varyansı `10`, örneklem standart sapması ise yaklaşık `3,1623` olur. **Evren** seçildiğinde varyans `8`, standart sapma yaklaşık `2,8284` olur. Her iki durumda da 90. yüzdelik `9,2` olur.

## Örneklem ve evren standart sapması

Standart sapma, değerlerin ortalama etrafındaki yayılımını verilerin ölçü birimiyle ifade eder. Varyans, standart sapmanın karesidir. Evren varyansını hesaplamak için değerlerin ortalamadan sapmalarının karelerini toplayıp değer sayısına, yani `n`'ye bölün. Evren varyansını bir örneklemden tahmin etmek için `n − 1`'e bölün. Standart sapma, varyansın kareköküdür. Evren tek bir gözlemden oluşuyorsa standart sapma sıfırdır. Örneklem standart sapması için en az iki gözlem gerekir.

## Yüzdelik nasıl hesaplanır?

Hesaplayıcı değerleri sıralar ve sıfırdan başlayan `(n − 1) × p/100` konumunu bulur. Burada `p`, istediğiniz yüzdeliktir. Konum iki değerin arasında kalırsa doğrusal enterpolasyon uygulanır. Örnekte 90. yüzdelik `3,6` konumundadır. Bu konum, `8` ile `10` arasındaki uzaklığın `8`'den itibaren %60'ına denk gelir ve sonuç `9,2` olur. En küçük değer, medyan ve en büyük değer sırasıyla 0., 50. ve 100. yüzdeliklerdir. Diğer yüzdelik hesaplama yöntemleri, özellikle küçük veri kümelerinde farklı sonuçlar verebilir.
