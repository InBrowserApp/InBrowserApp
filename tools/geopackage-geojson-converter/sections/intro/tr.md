## GeoPackage dosyasını GeoJSON'a dönüştürme

Bir `.gpkg` dosyası açın ve vektör katmanı veya öznitelik tablosu seçin. Araç, coğrafi detayları haritada önizler ve seçilen verileri GeoJSON FeatureCollection olarak hazırlar. Desteklenen katman koordinatlarını WGS 84 boylam ve enlem değerlerine dönüştürür. Öznitelik tabloları, geometrisi null olan detaylar olarak dışa aktarılır.

## GeoJSON dosyasını GeoPackage'e dönüştürme

WGS 84 koordinatları kullanan bir `.geojson` veya `.json` dosyası açın. Bir FeatureCollection, tek bir Feature veya bağımsız bir geometri kullanabilirsiniz. Araç, masaüstü CBS yazılımında açabileceğiniz tek vektör katmanlı bir GeoPackage oluşturur. Dosya geometriyi, öznitelikleri ve WGS 84 koordinat sistemi tanımını içerir.

## Koordinatlar ve öznitelikler nasıl saklanır?

Geometride Z koordinatı varsa yükseklik korunur. GeoJSON'a aktarılırken koordinatlar boylam, enlem ve varsa yükseklik değerleriyle yazılır. GeoJSON özniteliklerindeki nesneler ve diziler, GeoPackage dosyasında JSON metni olarak saklanır. GeoPackage alanlarındaki ikili veriler GeoJSON'da Base64 metni olarak saklanır. Çakışan veya ayrılmış öznitelik adları, GeoPackage sütunlarına uyacak şekilde değiştirilir. Özgün GeoJSON detay kimlikleri ayrı bir sütunda saklanır. Büyük katmanlarda önizleme detayların bir bölümünü gösterebilir. İndirilen dosya seçilen katmanın tamamını içerir.

## Dosyaları yüklemeden dönüştürme

Her iki yönde dönüşüm de tarayıcınızda çalışır. Birden fazla katman içeren GeoPackage'i incelemek için örneği deneyebilir veya kendi dosyanızı açıp sonucu indirebilirsiniz.
