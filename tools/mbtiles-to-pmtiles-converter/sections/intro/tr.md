## MBTiles arşivini PMTiles v3 biçimine dönüştürme

Bir `.mbtiles` dosyası açın ve oluşan `.pmtiles` arşivini indirin. İndirmeden önce döşeme biçimini, döşeme sayısını, yakınlaştırma aralığını ve çıktı boyutunu kontrol edin. Dönüştürmenin nasıl çalıştığını görmek için örnek liman haritasını deneyin. Arşiv cihazınızda işlenir.

## Mevcut harita döşemelerini koruma

Dönüştürücü, harita içeriğini ve kapsadığı alanı koruyarak döşemelerin dosyada saklanma biçimini değiştirir. MVT vektör döşemelerini ve PNG, JPEG, WebP ya da AVIF raster döşemelerini destekler. Atıf bilgilerini, vektör katmanı bilgilerini ve diğer harita meta verilerini de aktarır. En fazla 128 MiB boyutunda, tek biçimde en çok 100.000 döşeme içeren ve yakınlaştırma düzeyleri 0 ile 26 arasında olan bir arşiv kullanın.

## PMTiles dosyasını web’de kullanma

PMTiles, haritanın döşeme dizinini ve verilerini tek dosyada saklar. Sunucu HTTP bayt aralığı isteklerini destekliyorsa MapLibre gibi harita araçları, yalnızca görünümdeki döşemeler için gereken baytları isteyebilir. Yayımlamadan önce arşivi incelemek için çıktıyı PMTiles Görüntüleyici ile açın.
