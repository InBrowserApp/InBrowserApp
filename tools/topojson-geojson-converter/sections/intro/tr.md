## TopoJSON dosyasını GeoJSON'a dönüştürme

Bir `.topojson` veya `.json` dosyası açın. Tüm adlandırılmış nesneleri tek bir GeoJSON FeatureCollection olarak dışa aktarın veya bir nesne seçip ayrı olarak indirin. Dönüştürücü ortak yayları her detayın koordinatlarına açar ve TopoJSON dosyasına kaydedilmiş koordinat dönüşümünü uygular.

## GeoJSON dosyasını TopoJSON'a dönüştürme

Bir GeoJSON FeatureCollection, Feature veya bağımsız geometri açın. Dönüştürücü adlandırılmış tek bir nesne içeren bir TopoJSON topolojisi oluşturur ve ortak sınırlardaki yayları yeniden kullanır. Koordinatlar kaynağın hassasiyetini korur. Detay öznitelikleri ve kimlikleri geometriyle birlikte aktarılır. Yükseklik gibi ek koordinat değerleri içeren yollar, yolun tamamı eşleştiğinde aynı yayları paylaşır.

## Hangi biçim ne zaman kullanılır?

TopoJSON, bağlantılı şekilleri ortak yaylar etrafında gruplar. Bu özellik komşu bölgeleri ve sınırları gösteren haritalarda kullanışlıdır. GeoJSON her detayın koordinatlarını ayrı tutar. Coğrafi veri düzenleyicilerinde, CBS araçlarında ve web haritalarında kullanılabilir. Komşu bölgeleri ve ayrı bir istasyon nesnesini görmek için örneği deneyin.

## Sonucu önizleyip indirme

Harita coğrafi koordinatları olan detayları önizler. İndirilen dosya, harita önizlemesinde gösterilmeyen detaylar da dahil olmak üzere seçimin tamamını içerir. Dönüşüm, dosyanızdaki koordinatları kullanarak tarayıcınızda gerçekleşir.
