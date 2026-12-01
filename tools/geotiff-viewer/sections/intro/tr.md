## GeoTIFF dosyası nasıl açılır?

Bir .tif veya .tiff dosyası seçin ya da dosyayı görüntüleyiciye sürükleyip bırakın. Dosyanız yoksa **Örneği dene** seçeneğini kullanın. Örnek, bu araç için oluşturulmuş küçük bir yükseklik rasterıdır. Önizleme ve raster bilgileri cihazınızda işlenir. Dosyanız karşıya yüklenmez.

## Rasterı veya tek bir bandı görüntüleyin

**Görünüm** menüsünden tek bir bandı ya da varsa renkli görüntüyü seçin. Görüntüleyici, ayrıntıları belirginleştirmek için tek banttaki değerleri tüm gri ton aralığına yayar. Tek bant önizlemesinde, değeri dosyanın NoData değerine eşit olan pikseller saydam görünür. Büyük rasterların önizlemesi, pikseller örneklenerek oluşturulur. Ayrıntıları görmek için yakınlaştırın, görüntünün tamamına dönmek için **Rasterı ekrana sığdır** seçeneğini kullanın.

## GeoTIFF’i PNG olarak dışa aktarın

Paylaşmak istediğiniz renkli görüntüyü veya bandı seçin, ardından **PNG indir** seçeneğine tıklayın. Yakınlaştırmış olsanız bile önizlemenin tamamı dışa aktarılır ve saydam alanlar korunur. İndirme düğmesinin yanında gösterilen boyutlar PNG dosyasına aittir. Büyük rasterlar, önizlemenin en uzun kenarı en fazla 1.400 piksel olacak şekilde örneklenir. PNG yalnızca ekranda gösterilen görüntünün piksellerini içerir. Kaynak raster değerleri, koordinat referans sistemi ve coğrafi referans bilgileri GeoTIFF dosyasında kalır.

## GeoTIFF meta verilerini okuyun

GeoTIFF, raster verisiyle birlikte piksellerin yeryüzündeki konumunu belirleyen bilgileri saklar. Veri kümesini tanımak için piksel boyutlarına ve bant sayısına bakın. Koordinat referans sistemi (CRS) ve kapsam dosyaya gömülü meta verilerden okunur. Kapsam, özgün koordinat sisteminde gösterilir. Bu sistem dereceyi veya metre gibi bir projeksiyon birimini kullanabilir. Standart bir TIFF dosyası da görüntü olarak açılabilir. Eksik konumsal meta veriler mevcut değil olarak gösterilir.
