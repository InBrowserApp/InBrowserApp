## Birden fazla grubun ortalamasını karşılaştırın

Tek bir faktörle tanımlanan bağımsız gruplarda sayısal bir sonucu karşılaştırmak için tek yönlü varyans analizi (ANOVA) kullanın. Örneğin farklı yöntemlerle eğitim alan üç sınıfın sınav puanlarını karşılaştırın. Başlık satırı olmadan her grubu bir sütuna yapıştırın. Her grupta en az iki değer olmalıdır. Grup büyüklükleri farklı olabilir. E-tablodaki boş hücreler kendi sütunlarında atlanır.

## ANOVA tablosunu okuyun

Örnekte gruplar `1, 2, 3`, `3, 4, 5` ve `5, 6, 7` olup ortalamaları 2, 4 ve 6'dır. Sıfır hipotezi tüm anakütle ortalamalarının eşit olduğudur.

Gruplar arası kareler toplamı (SS) 24, grup içi SS ise 6'dır. Kareler ortalamasını (MS) bulmak için her birini serbestlik derecesine (df) bölün. Üç grup ve dokuz gözlem için serbestlik dereceleri 2 ve 6'dır. İki kareler ortalamasının oranı **F(2, 6) = 12** ve sağ kuyruk **p değeri 0,008** verir.

Eta kare (η²), gruplar arası SS'nin toplam SS'ye bölünmesidir. Burada 24 / 30 = 0,8 olduğundan gözlenen değişkenliğin %80'i grup üyeliğiyle açıklanır. Bu tek başına nedensellik göstermez.

## Bu test ne zaman uygundur?

Klasik F testi gözlemlerin bağımsız, artıkların yaklaşık normal dağılımlı ve anakütle varyanslarının eşit olduğunu varsayar. Özellikle grup büyüklükleri farklıysa örneklem standart sapmalarını karşılaştırın ve aykırı değerleri kontrol edin. Varyansları eşit olmayan iki bağımsız grup için [Welch iki örneklem t testini](../two-sample-t-test-calculator/) kullanın. Aynı kişilerin önce ve sonra ölçümleri için [eşleştirilmiş t testini](../paired-t-test-calculator/) kullanın.

Küçük bir p değeri, en az bir ortalamanın farklı olduğuna ilişkin kanıttır. Hangi grupların farklı olduğunu göstermez. Tek tek çiftleri incelemek için Tukey testi gibi bir çoklu karşılaştırma yöntemi kullanın.
