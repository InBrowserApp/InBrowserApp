## GeoTIFF’i koordinat sınırlarına göre kırpma

Bir GeoTIFF (`.tif` veya `.tiff`) açın ve raster önizlemesi üzerinde sürükleyerek bir dikdörtgen çizin. İstediğiniz alanın koordinatlarını biliyorsanız batı, güney, doğu ve kuzey sınırlarını doğrudan girebilirsiniz. Çıktı sınırlarını ve piksel boyutlarını kontrol edin, ardından kırpılmış GeoTIFF dosyasını indirin. Örnekteki küçük yükseklik rasterı üzerinde iki yöntemi de deneyebilirsiniz.

## Koordinatları rasterın sistemine göre girme

Sınır alanlarının üzerinde gösterilen koordinat referans sistemini kullanın. EPSG:4326 gibi bir coğrafi sistemde X boylamı, Y enlemi gösterir ve birim derecedir. UTM projeksiyonundaki bir rasterda X doğu, Y kuzey koordinatıdır ve birim metredir. Araç, istediğiniz alanı rasterın kapsamıyla sınırlar ve dikdörtgenle kesişen piksellerin tamamını dahil eder. Çıktı sınırları bu piksellerin gerçek kenarlarını gösterir.

## Özgün raster verilerini koruma

Kırpılmış dosya, kaynak koordinat sistemini, piksel çözünürlüğünü, bantları ve NoData değerini korur. Kayıpsız sıkıştırılan dosya QGIS’te veya başka bir CBS uygulamasında açılabilir. Araç, kuzeyi yukarıda olan ve koordinat sistemi dosyaya gömülü GeoTIFF’leri destekler. Dosyalar tarayıcınızda işlenir.
