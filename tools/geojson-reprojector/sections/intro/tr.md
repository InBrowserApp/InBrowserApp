## GeoJSON dosyalarının projeksiyonu nasıl değiştirilir?

Bir veya daha fazla .geojson ya da .json dosyası açın. Her dosyada belirtilen koordinat referans sistemini kullanmak için «Kaynak koordinat sistemi» alanını boş bırakın. Koordinat sistemi belirtilmeyen dosyalarda WGS 84 kullanılır. Kaynak sistemi biliyorsanız alana girerek tüm dosyalara uygulayabilirsiniz. Hedef sistemi girin, «Dosyaları dönüştür» seçeneğini kullanın ve sonucu tek tek veya ZIP olarak indirin.

## Hangi koordinat sistemlerini kullanabilirim?

EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) veya bir WGS 84 UTM bölgesi gibi yaygın bir EPSG kodu seçebilirsiniz. Desteklenen bir PROJ dizesi veya WKT tanımı da girebilirsiniz. Araç her koordinatın ilk iki değerini dönüştürür. Varsa yükseklik ve ölçü değerleri korunur. Coğrafi koordinatlarda önce boylam, sonra enlem girilir. İzdüşüm koordinatlarında önce doğu, sonra kuzey değeri girilir.

## Çıktı için ne zaman WGS 84 seçilir?

Boylam ve enlem kullanan RFC 7946 uyumlu GeoJSON için EPSG:4326’yı seçin. Diğer hedeflerde koordinatlar seçilen sisteme dönüştürülür ve sistem tanımı GeoJSON dosyasına eklenir. Bu dosyayı destekleyen CBS yazılımlarında açabilirsiniz. Dosyalar, koordinat dönüşümü ve ZIP oluşturma işlemi tarayıcınızda kalır.
