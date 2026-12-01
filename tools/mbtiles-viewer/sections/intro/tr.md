## MBTiles dosyası nasıl açılır?

Bir `.mbtiles` dosyası seçin veya buraya bırakın. Görüntüleyici SQLite arşivini tarayıcınızda açar ve haritayı kayıtlı merkezin yakınında ya da döşeme kapsamı ekrana sığacak şekilde gösterir. Döşemeleri incelemek için haritayı kaydırıp yakınlaştırın. Veri kümesinin tamamına dönmek için **Döşeme kapsamını haritaya sığdır** seçeneğini kullanın. Kendi dosyanızı açmadan önce örnekteki vektör katmanlarını inceleyebilirsiniz.

## Raster görüntüler ve vektör döşemeleri

Raster arşivleri PNG, JPEG, WebP veya AVIF döşemeleri gibi doğrudan görüntülenebilen resimler içerir. Vektör arşivleri, çoğu zaman PBF olarak belirtilen Mapbox Vector Tiles (MVT) içerir. Görüntüleyici basit bir önizleme stili uygular. Renkler ve etiketler özgün haritadakilerden farklı olabilir. İstediğiniz detayları görmek için vektör katmanlarını açıp kapatın. Özniteliklerini okumak için haritada bir geometri seçin.

## Yakınlaştırma düzeyleri ve kapsam nasıl incelenir?

Arşiv bilgileri döşeme biçimini, kullanılabilir yakınlaştırma düzeylerini ve coğrafi sınırları gösterir. Boş bir alanda arşive ait döşeme bulunmayabilir. Kapsamı yeniden haritaya sığdırıp kullanılabilir aralıkta yakınlaştırarak veri içeren alanı bulun. Kapsam ve yakınlaştırma düzeyleri tüm arşiv için gösterilir. Bazı alanlarda daha az yakınlaştırma düzeyi olabilir.

## Dosya yüklemeden harita açma

MBTiles dosyanız tarayıcınızda kalır. Görüntüleyici SQLite veritabanını arka planda okur. Çok büyük dosyaların açılması tarayıcının kullanılabilir belleğine bağlıdır. Önizleme arşivinizdeki döşemeleri kullanır ve harici bir altlık harita yüklemez.
