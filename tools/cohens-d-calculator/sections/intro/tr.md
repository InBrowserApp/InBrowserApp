## Gruplar birbirinden ne kadar farklı?

Cohen d, iki ortalama arasındaki farkı standart sapma birimiyle ifade eder. Aynı ölçekte ölçülen bağımsız grupları, örneğin aynı sınava giren iki sınıfı karşılaştırmak için kullanın. Her grubun örneklem büyüklüğünü, ortalamasını ve örneklem standart sapmasını girin. Bir makalede bunun yerine ortalamanın standart hatası verilmişse, basit rastgele örneklemin standart sapmasını bulmak için bu hatayı örneklem büyüklüğünün kareköküyle çarpın.

A grubundaki 20 öğrencinin ortalamasının 85, B grubundaki 20 öğrencinin ortalamasının 80 puan olduğunu varsayın. Her iki örneklemin standart sapması 10 puandır. Beş puanlık fark `d = (85 − 80) / 10 = 0.5` verir ve Hedges g yaklaşık 0.4901 olur. Grupları değiştirmek, büyüklüğü değiştirmeden iki işareti de tersine çevirir. Düşük puanların daha iyi olduğu durumlarda pozitif etki mutlaka arzu edilen bir sonuç değildir.

## Cohen d ve Hedges g nasıl hesaplanır?

Birleştirilmiş standart sapma, örneklem varyanslarının ağırlıklı ortalamasının kareköküdür. Her grubun ağırlığı, örneklem büyüklüğünün bir eksiğidir. Hesaplayıcı A ortalamasından B ortalamasını çıkarıp sonucu bu birleştirilmiş standart sapmaya böler. Her iki grupta da değişkenlik sıfırsa bölme işlemi için bir ölçek yoktur.

Cohen d, küçük örneklemlerde anakütle etkisinin büyüklüğünü olduğundan fazla tahmin etme eğilimindedir. Hedges g, d değerini `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))` düzeltme katsayısıyla çarpar; burada Γ gama fonksiyonu ve `ν = nA + nB − 2`'dir. Örneklemler büyüdükçe iki tahmin birbirine yaklaşır.

## Doğru karşılaştırmayı seçme

Anakütlelerin değişkenliği benzer olduğunda birleştirilmiş ölçeği yorumlamak daha kolaydır. Etkiyi alanınızda önemli olan farklara göre değerlendirin. Etki büyüklüğü tek başına istatistiksel anlamlılığı göstermez. Güven aralığı ve ortalama farkı testi için [Welch t testini](../two-sample-t-test-calculator/) kullanın.

Ham gözlemler için önce her grubun [örneklem standart sapmasını](../standard-deviation-percentile-calculator/) hesaplayın. Aynı kişilerin önce ve sonraki puanlarındaki değişimi değerlendirmek için [eşleştirilmiş t testini](../paired-t-test-calculator/) kullanın.
