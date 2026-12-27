## Bir uyarıdan sonra gerçek kusur olasılığı nedir?

Parçaların %1’inin kusurlu olduğunu varsayın. Bir tarayıcı kusurlu parçaların %90’ını ve sağlam parçaların %5’ini işaretler. 10.000 parçada, 100 kusurlu parçadan 90 gerçek uyarı ve 9.900 sağlam parçadan 495 yanlış uyarı beklenir. İşaretlenen 585 parçanın yalnızca 90’ı kusurludur, bu da yaklaşık %15,38’dir. Sağlam parçalar çok daha yaygın olduğunda küçük bir yanlış pozitif oranı bile önemlidir.

## Üç olasılığı girin

Test edilen topluluktaki temel oranı önsel olasılık olarak kullanın. Doğru pozitif oranına duyarlılık da denir. Özgüllüğü biliyorsanız yanlış pozitif oranını bulmak için %100’den çıkarın. Örneğin %95 özgüllük, sağlam parçalar arasında %5 yanlış pozitif anlamına gelir.

## Bayes teoremi

`A` bir kusuru, `B` ise bir uyarıyı göstersin. Uyarı olasılığı `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)` olur. Sonsal olasılığı bulmak için kusur ve uyarının birlikte gerçekleşme olasılığını bu toplama bölün: `P(A|B) = P(A) × P(B|A) / P(B)`.

Uyarı imkânsızsa sonsal olasılık tanımsızdır. Beklenen sayılar kesirli olabilir. Aynı uyarı olasılığına sahip bağımsız kontrollerde belirli sayıda uyarı alma olasılığını tahmin etmek için [olasılık dağılımı hesaplayıcısındaki](../probability-distribution-calculator/) binom seçeneğini kullanın.
