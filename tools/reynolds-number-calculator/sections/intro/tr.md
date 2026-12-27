## Akış laminer mi, türbülanslı mı?

Tam dolu dairesel bir boru için kesitteki ortalama hızı ve iç çapı girin. 20 °C’deki su 25 mm’lik boruda 1 m/s hızla akarken Reynolds sayısı yaklaşık 24.900’dür. Bu, türbülanslı akışa işaret eder. Dakikada taşınan hacmi biliyorsanız hızı bulmak için önce [boru debisi hesaplayıcısını](../pipe-flow-rate-calculator/) kullanın.

Düz ve dairesel bir boruda Newton tipi akışkanın akışı genellikle 2.300 altında laminer, 4.000 üzerinde türbülanslıdır. Bu hesaplayıcı iki sınırı da geçiş aralığına dahil eder. Pürüzlülük, giriş koşulları ve bozucu etkiler geçişi değiştirebilir. Diğer şekillerde kanadın veter uzunluğu gibi probleme uygun uzunluğu seçin. Boru eşikleri burada geçerli değildir.

## Reynolds sayısı formülü

Reynolds sayısı atalet ve viskoz kuvvetleri karşılaştırır ve birimsizdir. Hızı `v` karakteristik uzunluk `L` ile çarpın ve kinematik viskoziteye `ν` bölün.

`Re = vL / ν = ρvL / μ`

Dinamik viskoziteyi `μ` biliyorsanız yoğunluğu `ρ` da girin. Hesaplayıcı `ν = μ / ρ` kullanır. Bir santipoaz (cP) bir milipaskal saniyeye eşittir. Bir santistok (cSt) saniyede bir milimetrekareye eşittir.

## Hangi viskoziteyi kullanmalıyım?

Hazır değerler 20 °C’de yaklaşık kinematik viskozite olarak su için 1,004 cSt, bir atmosferdeki hava için 15,1 cSt kullanır. Diğer koşullarda gerçek çalışma sıcaklığı ve basıncındaki özellikleri kullanın. Kütle ve hacmi biliyorsanız [yoğunluk hesaplayıcısı](../density-calculator/) yardımcı olabilir.
