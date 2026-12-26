## Bükülmüş bir parçadan düz kesim parçasına

Bu hesaplayıcıyı iç yarıçapı sabit olan tek bir büküm için kullanın. Sac kalınlığını ve tamamlanmış iç yarıçapı aynı birimle girin. Büküm açısı sacın düz konumdan ne kadar döndüğünü gösterir. Teknik resimde iç açı verilmişse bu açıyı 180° değerinden çıkarın.

Açınım uzunluğu için iki dış yüzeyi hayali kesişim noktalarına kadar uzatın. A ve B uzunluklarını bu köşeden uçlara kadar ölçün. Teğet noktalarına kadar olan iki düz uzunluğu zaten biliyorsanız büküm payını doğrudan bu uzunluklara ekleyin.

## Büküm payı ve büküm eksiltmesi

Nötr eksen, büküm sırasında uzunluğunu koruyan katmandır. K faktörü, bu katmanın iç yüzeye uzaklığının sac kalınlığına bölümüdür. Kalınlık T, iç yarıçap R ve radyan cinsinden büküm açısı θ olduğunda bu katman boyunca yay uzunluğu **büküm payıdır**.

- Büküm payı `BA = θ × (R + K × T)`
- Her koldaki dış geri çekilme mesafesi `S = (R + T) × tan(θ / 2)`
- Büküm eksiltmesi `BD = 2 × S − BA`
- Açınım uzunluğu `L = A + B − BD`

2 mm kalınlığında sacda 3 mm iç yarıçap ve K = 0,4 ile yapılan 90° bükümde pay 5,969 mm, her geri çekilme mesafesi 5 mm olur. 50 mm ve 30 mm dış kolların toplamından 4,031 mm eksiltmeyi bir kez çıkarın. Düz parçanın uzunluğu 75,969 mm olur.

## K faktörünü seçme

Başlangıç değeri 0,4 bir örnektir. Malzeme, takım ve şekillendirme yöntemi sonucu etkiler. Seri kesimden önce atölyenin büküm tablosunu kullanın veya bir deneme parçasını kontrol edin. Geri çekilme mesafesinden kısa bir kol teğet noktasına ulaşamaz. Kullanılan takımlar daha uzun bir flanş gerektirebilir.

Bu model kenar kıvırmaları ve birden fazla bükümü kapsamaz. Düz parça uzunluğunu bulduktan sonra [metal ağırlığını](../metal-weight-calculator/) hesaplayabilir veya [doğrusal kesim optimizasyonuyla](../linear-cut-list-optimizer/) tekrarlı kesimleri planlayabilirsiniz.
