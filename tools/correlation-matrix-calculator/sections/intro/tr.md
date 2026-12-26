## Korelasyon matrisi nasıl hesaplanır?

Elektronik tablodaki sütunları ilk satırdaki adlarıyla birlikte kopyalayın. Her satır aynı günün satışları ve hava durumu gibi tek bir gözlemi temsil etmelidir. Tarih, kimlik ve etiketleri dışarıda bırakın. Başlık yoksa ilk satır seçeneğini kapatarak A, B, C gibi adlar kullanın. Ondalık virgül kullanıyorsanız sütunları sekmeyle veya noktalı virgülle ayırın.

İki değişkenin kesiştiği hücreye bakın. Örnekteki altı gün boyunca sıcaklığın soğuk içecek satışlarıyla Pearson korelasyonu yaklaşık **0,951**, sıcak içecek satışlarıyla ise **−0,922** değerindedir. Matris simetriktir. Köşegen her sütunu kendisiyle karşılaştırır.

## Pearson mı Spearman mı?

**Pearson korelasyon katsayısı r** doğrusal ilişkiyi ölçer. Değerlerin kendi ortalamalarından sapmaları çiftler hâlinde çarpılıp toplanır. Sonuç, iki değişkenin sapma kareleri toplamlarının çarpımının kareköküne bölünür. Tek bir aykırı değer sonucu büyük ölçüde değiştirebilir. [Doğrusal Regresyon Hesaplayıcı](../linear-regression-calculator/) ile iki değişkenin saçılım grafiğini inceleyin.

**Spearman sıra korelasyon katsayısı ρ** bir değişken artarken diğerinin ne kadar tutarlı biçimde arttığını veya azaldığını ölçer. Pearson formülü sıralara uygulanır. Eşit değerler ortalama sırayı alır. Soğuk içecek satışlarıyla karşılaştırmada sıcaklığın 22 derece olduğu iki günün de sırası 4,5 olur.

## Renkler ve örneklem büyüklükleri ne anlama gelir?

+1’e yakın değerler güçlü pozitif, −1’e yakın değerler güçlü negatif ilişki gösterir. Sıfır değeri eğrisel bir ilişkiyi gizleyebilir. Korelasyon tek başına nedenselliği kanıtlamaz.

Her hücrede yalnızca iki değerin de bulunduğu satırlar kullanılır ve sıralar yeniden hesaplanır. Eksik ziyaretçi sayısı ilgili çiftlerde gözlem sayısını beşe indirir. Yalnızca iki gözlem varsa ve iki değişken de farklı değerler alıyorsa katsayı her zaman +1 veya −1 olur. Bu nedenle **n** değerini kontrol edin. Sabit sütunla korelasyon tanımsızdır.

Katsayıları elektronik tabloya kopyalayın veya CSV indirin. Sütun adları korunur, tanımsız değerler boş kalır. Değişkenlerin yayılımını karşılaştırmak için [Kutu Grafiği Oluşturucu](../box-plot-maker/) aracını kullanın.
