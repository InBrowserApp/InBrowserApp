## McNemar testi ne zaman kullanılır?

Her kişi veya öğe için iki evet/hayır sonucu varsa bu testi kullanın; örneğin bir atölyeden önce ve sonra aynı soruya verilen yanıtları karşılaştırın. Çiftler birbirinden bağımsız olmalı ve yalnızca eksiksiz çiftler dahil edilmelidir. İki zamana ait ayrı toplamlar kaç kişinin yanıtını değiştirdiğini göstermez.

Aynı test kümesinde iki sınıflandırıcıyı da karşılaştırabilirsiniz. İlk modeli satırlara, ikincisini sütunlara yerleştirin. Doğru tahmini evet, hatayı hayır olarak sayın. Her model için ayrı bir [karışıklık matrisi](../confusion-matrix-calculator/), modellerin aynı örneklerde hata yapıp yapmadığını göstermez.

## Eşleştirilmiş tablo nasıl girilir?

Bu iki satırı herhangi bir hücreye yapıştırın veya örneği yükleyin. İlk satır önce evet diyenleri, ilk sütun sonra evet diyenleri içerir.

```text
18  2
12  18
```

50 kişiden 18'i iki kez de evet, 18'i iki kez de hayır dedi. İki kişi evetten hayıra, 12 kişi hayırdan evete geçti. Evet diyenlerin oranı %40'tan %60'a, yani 20 yüzde puan arttı.

## Kesin p değeri nasıl hesaplanır?

`b` evetten hayıra, `c` hayırdan evete geçenlerin sayısı olsun. Marjinal oranların eşit olduğu sıfır hipotezi altında, değişen çiftler arasında iki yön de eşit olasılıklıdır. `X ~ Binomial(b + c, 0.5)` için iki yönlü p değeri `min(1, 2 × P(X ≤ min(b, c)))` olur.

Burada 14 çift değişti ve küçük sayı 2 olduğundan `p ≈ 0.01294` bulunur. Bu, oranların eşitliğine karşı kanıttır; değişime atölyenin neden olduğunu kanıtlamaz. Kimse değişmediğinde hesaplayıcı yüzdeleri gösterir ve p değerini boş bırakır.

Kesin test, uyumsuz çift sayısı az olduğunda da çalışır. Süreklilik düzeltmeli veya düzeltmesiz ki-kare yaklaşımı kullanan yazılımlar farklı sonuç verebilir. İkili sonuçlara sahip iki bağımsız grup için [Fisher kesin testini](../fishers-exact-test-calculator/) kullanın. Eşleştirilmiş sayısal ölçümler için [eşleştirilmiş t-testini](../paired-t-test-calculator/) değerlendirin.
