## İki GPS koordinatı arasındaki mesafe nedir?

Her çifti ondalık dereceyle **enlem, boylam** sırasına göre yapıştırın. Kuzey ve doğu pozitiftir. Güney veya batı için eksi işareti kullanın. Örneğin Londra `51.5074, -0.1278` yakınındadır. Ondalık virgül kullanırken değerleri noktalı virgülle ayırın: `51,5074; -0,1278`. Derece, dakika ve saniye için önce [koordinat dönüştürücüyü](/tr/tools/dms-coordinate-converter/) kullanın.

## WGS 84 elipsoidi üzerinde mesafe

Hesaplama, Dünya’nın kutuplarda hafif basık bir modeli olan WGS 84 elipsoidi üzerindeki en kısa yollardan birini izler. Haversine hesabı küre kullandığından sonuç farklı olabilir. Mesafeye yükseklik, arazi ve yol sapmaları dahil değildir. Koordinatlar tarayıcınızda kalır.

Ekvator boyunca `0, 0` noktasından `0, 1` noktasına mesafe yaklaşık **111,319 km** olur. Başlangıç kerterizi **90°**, orta nokta ise `0, 0.5` olur. Bir uluslararası mil 1.609,344 metre, bir deniz mili 1.852 metredir.

## Kerteriz ve coğrafi orta nokta

Başlangıç kerterizi, başlangıç noktasında gerçek kuzeyden saat yönünde ölçülür. Yol boyunca değişebilir. Dönüş kerterizini bulmak için noktaları değiştirin. Kutupta kerteriz, girdiğiniz boylamı referans alır.

Orta nokta, yüzey üzerindeki yolun yarısındadır. Örneğin `0, 179` ile `0, -179` arasında orta nokta 180° meridyeni üzerindedir. Boylamların ortalaması onu Dünya’nın karşı tarafına yerleştirirdi. Antipodlar dahil bazı nokta çiftleri için birden fazla en kısa yol mümkündür.
