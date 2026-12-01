## Koordinatlardan alan ve çevre hesaplayın

Bir GeoJSON dosyası açın, GeoJSON yapıştırın veya her satıra ondalık derece cinsinden bir enlem ve boylam çifti girin. Metin listesine önce enlemi yazın. Örneğin `51.503, -0.127` girin. GeoJSON’da önce boylam, ardından enlem gelir. İki ölçümü de görmek için **Hesapla** seçeneğini kullanın. Koordinat listesinde son nokta otomatik olarak ilk noktaya bağlanır.

## Delikler ve birden çok çokgen nasıl ölçülür?

Kenarlar WGS 84 elipsoidi üzerindeki en kısa jeodezik yolları izler. Yükseklik değerleri hesaba katılmaz. Çokgenin alanı, dış halkanın ayırdığı iki yüzeyden küçük olanının alanından deliklerin alanları çıkarılarak bulunur. Çevre hesabına dış sınır ile deliklerin kenarları girer. Birden çok çokgen varsa araç ölçümleri toplar. Örtüşen bölgeler, onları içeren her çokgen için sayılır.

## Çokgeni önizleyin ve birimleri seçin

Harita hesaplamada kullanılan çokgenleri gösterir. 180° meridyenini geçen sınırlar da görünür. Alan için metrekare, kilometrekare, hektar veya akre, çevre için metre, kilometre, fit veya mil seçin. Dosyalar ve koordinatlar tarayıcınızda kalır.
