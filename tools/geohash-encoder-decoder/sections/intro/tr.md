## Koordinatları Geohash’e dönüştürme

Önce enlemi, ardından boylamı ondalık derece olarak girin. Örneğin `42.6, -5.6`, beş karakter uzunluğunda `ezs42` verir. Ondalık virgül kullanıyorsanız `42,6; -5,6` girin. Derece, dakika ve saniye ile yazılmış koordinatlar için önce [enlem ve boylam dönüştürücüsünü](/tr/tools/dms-coordinate-converter/) kullanın.

Bir Geohash kodunu çözmek için kodu yapıştırın ve merkezi veya köşelerden birini kopyalayın. Koordinat çiftleri her zaman **enlem, boylam** sırasındadır. GeoJSON ters sırayı kullanır. Tüm dönüşümler, koordinatlar bir harita hizmetine gönderilmeden tarayıcınızda yapılır.

## Kodu çözülen nokta neden farklı?

Geohash, ızgaradaki dikdörtgen bir hücreyi tanımlar. `ezs42` çözüldüğünde hücrenin merkezi `42.60498046875, -5.60302734375` olarak bulunur. Hücre içindeki her nokta aynı kodu paylaşır; bu yüzden yalnızca koddan özgün nokta geri elde edilemez. Güneybatı ve kuzeydoğu köşeleri sınırlayıcı dikdörtgeni tanımlar.

## Uzunluk hassasiyeti nasıl etkiler?

Geohash, boylamdan başlayarak boylam ve enlemi sırayla böler. Her karakter beş kararı kodlar ve önceki hücreyi 32 küçük hücreye böler. Kod kısaltıldığında daha büyük bir üst hücre elde edilir. Gösterilen boyut, küresel Dünya modeli kullanılarak merkez enlemindeki genişliği ve meridyen boyunca yüksekliği tahmin eder. Hücreler kutuplara doğru daralır.

Yakın noktalar bir ızgara sınırının karşı taraflarına düşebilir ve çok farklı ön eklere sahip olabilir. Mesafeyi ölçmek için özgün koordinatlarla [GPS mesafe hesaplayıcısını](/tr/tools/latitude-longitude-distance-calculator/) kullanın.
