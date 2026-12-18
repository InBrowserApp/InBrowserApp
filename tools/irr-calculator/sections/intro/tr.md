## İç verim oranını hesaplama

Başlangıç yatırımını pozitif tutar olarak girin. Hesaplama aracı bunu sıfır anında nakit çıkışı olarak değerlendirir. Sonraki net nakit akışlarını aynı para biriminde, satır başına bir tutar olacak şekilde sırayla yapıştırın. Ek harcama için eksi işareti, ödeme olmayan dönem için `0` kullanın. Bir sıfırı silmek sonraki ödemeleri öne alır ve getiriyi değiştirir.

Her satır eşit uzunluktaki bir dönemin sonunu temsil eder. Yıllık ödemeler yıllık, aylık ödemeler aylık iç verim oranı verir. Aylık oranı yıllıklaştırmak için `(1 + r)^12 − 1` kullanın; r, ondalık biçimdeki aylık orandır. Düzensiz tarihler için hesap tablosundaki AİÇVERİMORANI işlevini kullanın.

## İç verim oranı formülü ve örnek

İç verim oranı, net bugünkü değeri sıfır yapan iskonto oranıdır. 1.000 yatırımın ardından yıllık 300, 400 ve 528 tahsilat için yıllık iç verim oranı **%10**’dur.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Tahsilatlar toplam 1.228 olup iskonto edilmemiş kazanç 228’dir. Excel’de `-1000`, `300`, `400` ve `528` değerlerini A1–A4 hücrelerine girip `=İÇ_VERİM_ORANI(A1:A4)` kullanın. Sonuç negatif olabilir. 1.000 yatırıp bir yıl sonra yalnızca 900 almak −%10 verir.

## İç verim oranı ne zaman tektir?

Bu araç sıfırları göz ardı ederek çıkıştan girişe tek işaret değişimini kabul eder. Daha fazla değişim birden fazla iç verim oranı verebilir. Örneğin `-100, 230, -132` nakit akışlarının %10 ve %20 olmak üzere iki oranı vardır. Özellikle boyutları farklı projeleri seçilen iskonto oranında karşılaştırmak için [net bugünkü değer hesaplama](/tr/tools/npv-calculator/) aracını kullanın.

Ara ödeme olmadan yalnızca başlangıç ve bitiş değerleriniz varsa [bileşik yıllık büyüme oranı hesaplama](/tr/tools/cagr-calculator/) aracını deneyin.
