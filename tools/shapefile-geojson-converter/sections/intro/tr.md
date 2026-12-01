## Shapefile nasıl GeoJSON'a dönüştürülür?

Bir Shapefile ZIP arşivi açın veya birbiriyle eşleşen bileşenleri birlikte seçin. `.shp` dosyası geometriyi, `.dbf` dosyası öznitelikleri saklar. Koordinatların WGS 84'e dönüştürülebilmesi için `.prj` dosyasını ekleyin. Veri kümesi, öznitelik metinlerinin kodlamasını belirten bir `.cpg` dosyası içeriyorsa onu da ekleyin. Projeksiyon dosyası yoksa boylam ve enlem aralıklarına uyan değerler WGS 84 koordinatları olarak yorumlanır. Veride birden çok katman varsa birini seçip önizleyin ve GeoJSON olarak indirin.

## GeoJSON nasıl Shapefile ZIP'e dönüştürülür?

Koordinatları boylam ve ardından enlem sırasıyla yazılmış bir WGS 84 GeoJSON dosyası açın. ZIP arşivini indirip içindeki dosyaları aynı klasöre çıkarın. Ardından `.shp` dosyasını bir CBS uygulamasında açın. Her katman geometri dosyası, indeks, DBF öznitelik tablosu, WGS 84 projeksiyon dosyası ve UTF-8 kodlama dosyası içerir. Kaynakta farklı geometri türleri varsa noktalar, çizgiler ve çokgenler ayrı katmanlara yazılır. Geometrisi olmayan GeoJSON detayları atlanır.

## Dönüştürme sırasında neler değişir?

Her Shapefile katmanı tek bir geometri türü içerir. DBF biçimi alan adlarını 10 baytla sınırlar. Uzun adlar kısaltılabilir ve karmaşık GeoJSON öznitelik değerleri farklı biçimde kaydedilebilir veya atlanabilir. Dışa aktarılan Shapefile iki boyutlu geometri kullanır. Özgün alan adları, iç içe değerler veya yükseklik verileri gerekiyorsa kaynak dosyanızı saklayın. Dönüştürme işleminin tamamı tarayıcınızda yapılır.
