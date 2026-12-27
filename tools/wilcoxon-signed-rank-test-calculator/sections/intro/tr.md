## Wilcoxon işaretli sıralar testi ne zaman kullanılır?

Aynı kişi veya nesnelerin iki ölçümünü, örneğin eğitim öncesi ve sonrası puanları karşılaştırın. Başlıksız iki sütun yapıştırın ve her çifti aynı satırda tutun. Yalnızca bir sütunu sıralamak eşleşmeyi bozar. Ayrı gruplar için Wilcoxon sıra toplamı testi olarak da bilinen [Mann–Whitney U testini](../mann-whitney-u-test-calculator/) kullanın.

İşaretli sıralar testi değişimlerin işaretlerini ve göreli büyüklüklerini kullanır. Çiftlerin bağımsız ve farkların dağılımının simetrik olduğunu varsayar. Sıfır hipotezi altında bu dağılım sıfır merkezlidir. **Ortalama değişimi** ve güven aralığını tahmin etmek için [eşleştirilmiş t testini](../paired-t-test-calculator/) değerlendirin.

## Sıra toplamları nasıl okunur?

Örnekte ilk puan ikinciden çıkarıldığında 4, 2, −1, 5, 3, 1, 2 ve 0 elde edilir. Sıfırı çıkarın ve yedi mutlak farkı küçükten büyüğe sıralayın. Mutlak büyüklüğü 1 olan iki değişim 1 ve 2. sıraları paylaşır; bu yüzden her birine 1,5 sıra verilir.

Negatif değişim W− toplamına 1,5 ekler. Pozitif sıra toplamı W+ = 26,5'tir. Küçük toplam W = 1,5 ve kesin iki yönlü p değeri 0,046875'tir. Sütunları değiştirmek W+ ile W− değerlerini değiştirir; W ve p değeri aynı kalır.

## Hesaplayıcılar arasında p değerleri neden farklı olabilir?

En fazla 50 sıfır olmayan fark için bu hesaplayıcı, eşit sıraları koruyarak sıfır hipotezi altında eşit olasılıklı tüm işaret atamalarını sayar. Örnekte 128 atamadan 6'sı en fazla 1,5 olan küçük sıra toplamı verir. Çok az çift olduğunda tüm değişimler aynı yönde olsa bile p değeri büyük olabilir.

Daha büyük örneklemlerde hesaplayıcı, varyansı eşit sıralara göre düzeltilmiş ve ortalamaya doğru 0,5 süreklilik düzeltmesi uygulanmış normal yaklaşımı kullanır. Başka yazılımlar sıralamada sıfırları tutabilir veya düzeltmeyi atlayabilir. Küçük bir p değeri sıfır hipotezine karşı kanıt gösterir. Değişimin büyüklüğünü veya pratik önemini ölçmez.
