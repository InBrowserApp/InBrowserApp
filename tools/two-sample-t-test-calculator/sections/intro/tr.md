## İki örneklem t testi ne zaman kullanılır?

Boyutları veya varyansları farklı olsa bile iki bağımsız grubun ortalamalarını karşılaştırmak için Welch t testini kullanın. Örneğin iki öğrenci grubunun sınav puanlarını karşılaştırın. Her iki sınava aynı öğrenciler girdiyse eşleştirilmiş test kullanın. Her grup içindeki gözlemler de bağımsız olmalıdır. Küçük örneklemlerde güçlü aykırı değerler içermeyen yaklaşık normal dağılımlar arayın.

Her grubun büyüklüğünü, ortalamasını ve **örneklem standart sapmasını** (`n − 1` kullanılarak) girin. Tek tek puanlarınız varsa bu özetleri [standart sapma hesaplayıcıyla](../standard-deviation-percentile-calculator/) ayrı hesaplayın. Burada iki örneklem sapması da pozitif olmalıdır.

## p değeri ve güven aralığını okuma

A grubunda 30 öğrencinin ortalamasının 85 puan ve standart sapmasının 10 olduğunu varsayın. B’de 25 öğrencinin ortalaması 79, standart sapması 12 olsun. Gözlenen fark **6 puandır**. Anakütle ortalamaları farkının %95 güven aralığı yaklaşık −0,07 ile 12,07 puan arasındadır.

Standart hata `SE = √(10²/30 + 12²/25)` olur. 6’yı bu hataya bölmek `t ≈ 1,99` verir. Welch formülü yaklaşık 46,83 serbestlik derecesi verir. Anakütle ortalamaları eşitse ve test varsayımları geçerliyse her iki yönde en az bu kadar uç bir t istatistiği görme olasılığı yaklaşık **%5,25**’tir.

%5 anlamlılık düzeyinde bu sonuç ortalamaların eşitliğini reddetmek için yeterli değildir. Aralık sıfırı içerir ve A için önemli bir üstünlüğe de izin verir. Test eşdeğerliği kanıtlamaz. Tek bir anakütle ortalamasını tahmin etmek için [güven aralığı hesaplayıcıyı](../confidence-interval-calculator/) kullanın.
