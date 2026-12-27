## Örneklem ortalamasını hedefle karşılaştırın

Tek örneklem t-testi, anakütlenin standart sapması bilinmediğinde anakütle ortalamasının belirli bir değerden farklı olup olmadığını sınar. Gözlemleri yapıştırın veya örneklem büyüklüğünü, ortalamasını ve standart sapmasını girin. Varyansın paydasında `n − 1` kullanılarak hesaplanan standart sapmayı kullanın. Tüm hesaplamalar tarayıcınızda yapılır.

Bir teslimat ekibinin 30 dakikalık hedefi kontrol etmek istediğini varsayalım. Dakika cinsinden sekiz teslimat süresi `29 30 31 32 32 33 34 35` olsun. Ortalamaları 32, örneklem standart sapmaları 2'dir. Fark **2 dakikadır**. 7 serbestlik derecesiyle t istatistiği yaklaşık 2.828 ve çift yönlü p-değeri yaklaşık 0.0255'tir. Anakütle ortalaması için çift yönlü %95 güven aralığı yaklaşık 30.33 ile 33.67 dakika arasındadır.

## Tek yönlü mü, çift yönlü mü?

Verilere bakmadan önce alternatif hipotezi seçin. Her iki yöndeki fark önemliyse çift yönlü testi kullanın. Asıl soru ortalamanın 30 dakikayı aşıp aşmadığıysa üst kuyruk p-değeri yaklaşık 0.0127'dir. Ortalamanın 30'un altında olduğunu sınamak yaklaşık 0.9873 verir. Alternatif hipotezin değiştirilmesi p-değerini değiştirir. Gösterilen aralık her zaman iki kuyruğu kullanır.

Standart hata `s / √n` değeridir. t değerini bulmak için örneklem ortalamasından hedefi çıkarıp sonucu bu standart hataya bölün. Sıfır hipotezi ve test varsayımları altında p-değeri, seçilen yönde en az bu kadar uç bir istatistiğin ne sıklıkla ortaya çıkacağını ölçer. Büyük bir p-değeri eşitliği kanıtlamaz.

## Ne zaman başka bir test kullanılmalı?

Gözlemler bağımsız olmalıdır. Küçük örneklemlerde güçlü çarpıklık ve aykırı değerleri kontrol edin ve testi yalnızca anakütle dağılımı yaklaşık normalse kullanın. İki bağımsız grup için [Welch t-testini](../two-sample-t-test-calculator/) kullanın. Aynı birimlerde iki ölçüm için [eşleştirilmiş t-testini](../paired-t-test-calculator/) kullanın. Bir hedefi sınamadan ortalamayı tahmin etmek için [güven aralığı hesaplayıcısını](../confidence-interval-calculator/) kullanın.
