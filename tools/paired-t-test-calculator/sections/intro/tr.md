## Eşleştirilmiş t testi ne zaman kullanılır?

Aynı öğrencinin iki puanını, aynı nesneler üzerinde iki cihazın okumalarını veya bilerek eşleştirilmiş çiftlerin ölçümlerini karşılaştırmak için eşleştirilmiş t testini kullanın. Her satır aynı çifte ait olmalıdır. Sütunları ayrı ayrı sıralamak bu ilişkiyi bozar. İlişkisiz gruplar için [bağımsız iki örneklem t testini](../two-sample-t-test-calculator/) kullanın.

Başlık olmadan iki sayısal sütun yapıştırın. Her satırda önce değeri, ardından sonra değeri bulunur. Bir ölçüm eksikse kaynak verileri kontrol edin. Boşluğu doldurmak için kalan değerleri yukarı kaydırmayın. Test yalnızca tam çiftleri kullanır.

## Önce ve sonra puanları örneği

Örnekte ilk puan 68'den 72'ye değişir; fark +4'tür. Sekiz fark 4, 2, −1, 5, 3, 1, 2 ve 0'dır. Ortalama artış 2 puandır; %95 güven aralığı yaklaşık 0.33 ile 3.67 puan arasındadır.

Test sonucu 7 serbestlik derecesiyle `t = 2.828` ve yaklaşık 0.0255 iki yönlü p değeridir. Sütunların yerini değiştirmek ortalama farkın ve t istatistiğinin işaretlerini değiştirir. Aralık yaklaşık −3.67 ile −0.33 olur ve p değeri aynı kalır.

## Formül ve yorum

Her satırda ikinci ölçümden ilkini çıkarın. `n` çift sayısı, `d` farkların ortalaması, `s` ise bunların örneklem standart sapması olsun. Standart hata `s / √n` değeridir. `t` elde etmek için ortalama farkı standart hataya bölün. %95 aralık, `n − 1` serbestlik derecesi kullanılarak ortalamanın her iki yanında kritik t değeri ile standart hatanın çarpımı kadar uzanır.

Test çiftlerin bağımsız olduğunu varsayar. Küçük örneklemlerde **farkların** aşırı uç değerler olmadan yaklaşık normal dağıldığını kontrol edin. Bütün farklar aynıysa standart hata sıfırdır ve test hesaplanamaz.

Bu varsayımlar altında ve anakütle ortalama farkı sıfırken p değeri, sıfırdan her iki yönde en az gözlenen kadar uzak bir t istatistiği elde etme olasılığıdır. Etkinin büyüklüğünü ve belirsizliğini değerlendirmek için tahmini değişimi ve [güven aralığını](../confidence-interval-calculator/) kullanın. Küçük bir p değeri tek başına nedenselliği kanıtlamaz.
