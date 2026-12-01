## Shapefile dosyalarının projeksiyonu nasıl değiştirilir?

Shapefile içeren bir veya birden fazla ZIP dosyası açın ya da .shp, .dbf, .shx ve .prj dosyalarını birlikte seçin. Eşlik eden dosyaların uzantıdan önceki adları aynı olmalıdır. Her veri kümesinin .prj dosyasını kullanmak için «Kaynak koordinat sistemi» alanını boş bırakın. .prj dosyası yoksa veya içeriği yanlışsa kaynak sistemini kendiniz girin. Hedef koordinat sistemini seçip «Veri kümelerini dönüştür» seçeneğini kullanın.

## Çıktıda neler değişir?

Projeksiyon dönüşümü X ve Y koordinatlarını değiştirir, geometri dizinini günceller ve hedef koordinat sistemini yeni bir .prj dosyasına yazar. Mevcut .dbf öznitelikleri, .cpg kodlaması ve Z ile M değerleri korunur. Desteklenen bir EPSG kodu, PROJ dizesi veya yatay koordinat sistemine ait bir WKT tanımı seçebilirsiniz.

## İndirilen ZIP nasıl kullanılır?

Bir veri kümesinin ZIP dosyasını veya bütün sonuçları içeren ZIP dosyasını indirin. Arşivi açın ve .shp dosyasını eşlik eden dosyalarla birlikte CBS yazılımınızda açın. Başka bir veri kümesi farklı bir kaynak koordinat sistemi gerektirse bile başarıyla dönüştürülen dosyalar indirilebilir. Projeksiyon dönüşümü ve ZIP oluşturma işlemi tarayıcınızda gerçekleşir.
