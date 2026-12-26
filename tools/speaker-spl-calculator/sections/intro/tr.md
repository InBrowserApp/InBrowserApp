## Oturduğunuz yerde hoparlör ne kadar yüksek ses çıkarır?

Hoparlörün teknik bilgilerinden hassasiyetini bulun ve uygun referansı seçin. Bir hoparlörden oturduğunuz yere olan mesafeyi ve o hoparlöre verilen gücü girin. Sonuç, hoparlör eksenindeki ses basınç seviyesini (SPL) tahmin eder. Aynı mesafede gereken watt değerini görmek için hedef SPL girin.

1 metrede 1 watt ile 90 dB değerindeki bir hoparlör, 2 metrede 4 watt ile yaklaşık **90 dB SPL** üretir. Mesafenin iki katına çıkması seviyeyi yaklaşık 6 dB azaltır. Gücü dört katına çıkarmak seviyeyi geri getirir.

`L = S + 10 log₁₀(P) − 20 log₁₀(d)`

Burada S, 1 W ve 1 m’de hassasiyet; P, watt cinsinden güç; d ise metre cinsinden mesafedir. Bu hoparlörün 2 metrede **80 dB SPL** için yalnızca **0,4 W** güce ihtiyacı vardır. 10 dB daha yüksek bir tepe için on kat güç gerekir.

## 2,83 V değeri neden önemlidir?

Nominal 8 Ω değerinde 2,83 V yaklaşık 1 W’a, 4 Ω değerinde yaklaşık 2 W’a karşılık gelir. 2,83 V ile 90 dB değerindeki 4 Ω bir hoparlörün hassasiyeti **1 W’ta yaklaşık 87 dB**’dir. Hesaplayıcı referans gücü nominal empedanstan tahmin eder.

`P = V² / R`

## Tahminin kapsamı dışında kalanlar

Model, yakın alanın dışında serbest alandaki tek bir noktasal kaynağı varsayar. Yansımalar, yerleşim, frekans ve birden fazla hoparlör sonucu değiştirebilir. Empedans frekansla değişir; amfi kırpılması veya hoparlör sıkışması tepeleri sınırlayabilir. Hesaplanan watt değeri güvenli dinleme seviyesini veya güç dayanımını belirlemez.

Bağımsız ses kaynakları için [desibel hesaplayıcısını](/tr/tools/decibel-calculator/), dB/mW veya dB/V ile belirtilen kulaklıklar için [kulaklık gücü hesaplayıcısını](/tr/tools/headphone-power-calculator/) kullanın.
