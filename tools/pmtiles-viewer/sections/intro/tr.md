## PMTiles dosyası nasıl açılır?

Haritayı açmak için cihazınızdaki bir `.pmtiles` dosyasını seçin veya buraya bırakın. Görüntüleyici arşivde kayıtlı merkezin yakınında açılır ya da döşeme kapsamını haritaya sığdırır. Döşemeleri incelemek için haritayı kaydırın ve yakınlaştırın. Dosyanın kapsadığı alana dönmek için **Döşeme kapsamını haritaya sığdır** seçeneğini kullanın. Hangi katmanları ve öznitelikleri inceleyebileceğinizi görmek için örneği deneyin.

## Önizlemede neler görülebilir?

PMTiles v3, harita döşemelerini tek dosyada saklar. PNG, JPEG, WebP ve AVIF raster döşemelerinin yanı sıra Mapbox Vector Tiles (MVT) ve MapLibre Vector Tiles (MLT) içeriğini inceleyebilirsiniz. Görüntüleyici vektör verileri için temel bir stil kullanır. İlgilendiğiniz detayları görmek için katmanları açıp kapatın ve özniteliklerini incelemek için bir detay seçin.

## Arşivi yayımlamadan önce inceleyin

Doğru alanın ve ayrıntı düzeylerinin bulunduğunu doğrulamak için dosyada kayıtlı sınırları, döşeme biçimini ve yakınlaştırma aralığını kontrol edin. Yakınlaştırma aralığı arşivin tamamına aittir. Dışa aktarım sırasında bazı döşemeler hariç tutulduysa ilgili alanlar boş görünebilir veya daha az yakınlaştırma düzeyi içerebilir. Arşiv verileri sıkıştırılmamış ya da gzip ile sıkıştırılmış olabilir.

## Döşemeler gerektiğinde okunur

Görüntüleyici PMTiles dizinini okur ve haritada gezinirken gereken döşemeleri seçili dosyadan alır. Arşivin tamamının önceden belleğe yüklenmesi gerekmez. Dosya tarayıcınızda kalır ve önizleme ayrı bir altlık harita istemeden dosyadaki döşemeleri kullanır.
