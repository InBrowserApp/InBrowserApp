## İki kategorik değişken arasındaki ilişki nasıl test edilir?

Her grup için bir satır, her olası yanıt için bir sütun kullanın. Bağımsız gözlemlerin sayılarını girin. Her kişi veya öğe yalnızca bir hücrede yer almalı. Yüzdeleri, başlıkları ve toplamları eklemeyin. Hücreleri elektronik tablodan yapıştırabilirsiniz.

İki mağazanın her birinin 60 farklı müşteriye tercih ettikleri teslimat seçeneğini sorduğunu varsayın. Sütunlar sırasıyla mağazadan teslim alma, standart ve hızlı teslimatı gösterir.

```text
30  20  10
10  20  30
```

## Beklenen frekanslar ve χ² nasıl hesaplanır?

Mağaza ve tercih bağımsızsa her beklenen frekans, satır toplamı ile sütun toplamının çarpımının örneklem büyüklüğüne bölünmesidir. Burada her hücre için 60 × 40 ÷ 120 = **20** olur. Beklenen tablo girdiyle aynı sıradadır.

Her hücrede gözlenen ve beklenen frekans farkının karesini beklenen frekansa bölün. İlk hücrenin katkısı (30 − 20)² ÷ 20 = 5’tir. Altı katkının toplamı **χ² = 20** verir. Serbestlik derecesi (satırlar − 1) × (sütunlar − 1), yani **2**’dir.

## p değeri ne anlama gelir?

Bağımsızlık varsayımı altında en az bu büyüklükte bir istatistik elde etme olasılığı yaklaşık **0,0000454**’tür. Bu ilişkiye kanıttır ancak nedenselliği göstermez. Cramér V ilişkinin gücünü 0 ile 1 arasında açıklar. Burada yaklaşık **0,408**’dir.

Hesaplayıcı Yates süreklilik düzeltmesi olmadan Pearson testi kullanır. Bu nedenle 2 × 2 sonuçları düzeltme uygulayan yazılımlardan farklı olabilir. Küçük beklenen frekanslar yaklaşımı zayıflatır. Seyrek 2 × 2 tablo için Fisher kesin testini değerlendirin. Frekanslar yerine iki grup ortalamasını karşılaştırmak için [iki örneklem t-testini](../two-sample-t-test-calculator/) kullanın.
