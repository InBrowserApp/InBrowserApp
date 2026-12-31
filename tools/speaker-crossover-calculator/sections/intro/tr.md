## İki yollu pasif hoparlör filtresi nasıl hesaplanır?

Geçiş frekansını hertz, her sürücünün empedansını ohm cinsinden girin. Empedans eğrileri elinizdeyse geçiş frekansı yakınındaki empedans büyüklüğünü yaklaşık değer olarak kullanın. Nominal empedans yalnızca bir başlangıç değeridir. Multimetreyle ölçülen doğru akım direnci bundan çok farklı olabilir.

İki kol da amplifikatörün aynı çıkışına bağlanır. Her şemanın solundaki iki daire giriş uçlarını gösterir. Sağdaki dikdörtgen, sürücüyü bir direnç olarak temsil eder. Yüksek frekansları zayıflatmak için woofer’a seri bir bobin (L), düşük frekansları zayıflatmak için tweeter’a seri bir kondansatör (C) bağlanır. İkinci derece filtrelerde her sürücüye paralel bir bileşen daha eklenir.

## Hangi filtreyi seçmelisiniz?

Birinci derece filtrenin eğimi oktav başına 6 dB’dir. İki farklı ikinci derece filtrenin de eğimi oktav başına 12 dB’dir. Bu eğimlere durdurma bandında, geçiş frekansından uzakta ulaşılır. Geçiş frekansında birinci derece filtrede ve ikinci derece Butterworth filtresinde her koldaki zayıflama yaklaşık 3 dB’dir. İkinci derece Linkwitz–Riley filtresinde ise her koldaki zayıflama yaklaşık 6 dB’dir.

Örneğin 2.500 Hz geçiş frekansında, 8 Ω woofer ve 6 Ω tweeter için ikinci derece Butterworth filtresinin woofer kolunda **seri 0,7203 mH ve paralel 5,627 µF** kullanılır. Tweeter kolunda ise **seri 7,503 µF ve paralel 0,5402 mH** kullanılır.

## Formüller ve uygulamadaki sınırlar

Açısal frekans `ω = 2πf` ve kol direnci `R` olmak üzere birinci derece filtrede woofer için `L = R/ω`, tweeter için `C = 1/(ωR)` kullanılır. İkinci derece filtrelerde her iki kolda da `L = R/(ωQ)` ve `C = Q/(ωR)` formülleri kullanılır. Butterworth için `Q = 1/√2`, Linkwitz–Riley için `Q = 0.5` alınır. Sonuçlar henri ve farad cinsindendir.

İdeal ikinci derece filtrenin iki çıkışı arasında geçiş frekansında 180° faz farkı vardır. İkinci derece Linkwitz–Riley filtresinde sürücüler hizalıysa genellikle bir sürücünün kutupları ters bağlanır. Uygun kutuplama sürücülerin frekans yanıtına ve konumuna bağlıdır. Tweeter için önerilen en düşük geçiş frekansını ve eğimi, bileşenlerin nominal değerlerini ve amplifikatörün yükünü kontrol edin. Empedans, hassasiyet ve bobin direnci sonucu etkilediği için bitmiş hoparlörün frekans yanıtını ölçün.

Belirli bir frekansta bir bileşeni kontrol etmek için [reaktans hesaplayıcıyı](../reactance-calculator/), dinleme noktasındaki ses seviyesini tahmin etmek için [hoparlör SPL hesaplayıcıyı](../speaker-spl-calculator/) kullanın.
