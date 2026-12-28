## Google Haritalar Zaman Çizelgesi GPX'e nasıl dönüştürülür?

Telefonunuzdaki Zaman Çizelgesi dışa aktarımını kullanın. Android'de Ayarlar'da Konum altında Zaman Çizelgesi'ni arayın.

**iPhone** · Google Maps → Ayarlar → Konum ve gizlilik / Kişisel içerik

Menü adları sürüme göre değişir. Oluşan `Timeline.json` veya `location-history.json` dosyasını burada açın. Dönüştürücü harita istemeden dosyayı yerel olarak okur.

Tüm dosya için tarihleri boş bırakın veya başlangıç ya da bitiş tarihi seçip aralığı uygulayın. Her iki tarih de dahildir ve UTC kullanır. Zaman aralığını kontrol edip GPX 1.1 izini indirin. İzi [GPX görüntüleyicide](/tr/tools/gpx-viewer/) inceleyebilir veya tablo için [CSV'ye dönüştürebilirsiniz](/tr/tools/gpx-to-csv-converter/).

## Hangi konumlar ve zamanlar dahil edilir?

Dönüştürücü `semanticSegments` veya üst düzey giriş listesindeki `timelinePath` örneklerini okur. Bazı dışa aktarımlar `35.68°, 139.76°` gibi bir noktayı kendi zamanı ile saklar. Diğerleri `geo:35.68,139.76` ve parçanın başlangıcından dakika farkı kullanır.

Örneğin `2024-03-01T00:55:00+01:00` zamanında başlayan parça, 29 Şubat 23:55 UTC'de başlar. On dakika sonraki nokta 1 Mart 00:05 UTC'ye düşer. 1 Mart filtresi yalnızca sonraki noktayı içerir.

## İzimde neden boşluklar var?

Her yol ayrı kalır. Geçersiz veya filtrelenen nokta da bir kesinti başlatır. Ziyaretler, etkinlik özetleri ve eski Takeout `Records.json` verileri hariçtir. Dönüştürücü eksik konumları tahmin etmez veya örnekler arasında yol oluşturmaz.

İndirilen dosya evinizi veya iş yerinizi açığa çıkarabilir. Paylaşmadan önce hassas uç noktaları kaldırmak için [GPX iz kırpıcıyı](/tr/tools/gpx-track-trimmer/) kullanın.
