## Altyazılar video klibine göre nasıl kırpılır?

Uzun bir kayıttan kısa bir bölüm kestiğinizde orijinal altyazı dosyası hâlâ kaydın tamamının zaman çizelgesini kullanır. SRT veya WebVTT dosyasını seçin ve video düzenleyicide kullandığınız başlangıç ve bitiş zamanlarını girin. Klip süresini değil, orijinal zaman çizelgesindeki bitiş konumunu kullanın. Başlangıçtan sonrasının tümünü korumak için bitişi boş bırakın.

Yeni zaman damgalarını kontrol edip dosyayı indirin. Altyazıları adına göre bulan oynatıcılar için video ve altyazı dosyalarını `demo.mp4` ve `demo.srt` gibi eşleşen adlarla aynı klasöre koyun.

## Kesim noktalarında ne olur?

**01:30–02:00** arasındaki bir klipte, 01:32–01:35 arasındaki altyazı 00:02–00:05 arasında görünür. Başlangıçtaki altyazısız iki saniye korunur. Zamanlar saniye ve en fazla üç ondalık basamakla da girilebilir; 90.5 ve 01:30.500 aynı anı gösterir.

01:29–01:31 arasındaki altyazı 00:00–00:01 arasında korunur. Tam olarak 01:30'da biten veya 02:00'de başlayan altyazılar çıkarılır. Araç, kesim noktasını aşan altyazının metninin tamamını korur. Sözcükleri sesle karşılaştırın.

## Dosya biçimleri ve zamanlama

İndirilen dosya UTF-8 ve orijinal altyazı biçimini kullanır. SRT girdileri 1'den başlayarak yeniden numaralandırılır. Bağımsız WebVTT dosyalarında altyazı kimlikleri ve konumlandırma korunur. X-TIMESTAMP-MAP içeren akış segmentleri için önce bağımsız bir zaman çizelgesi gerekir.

Videonun kendisini kesmek için [Video Kırpıcı](/tr/tools/video-trimmer/) aracını kullanın. Altyazılar oynatma sırasında giderek senkronunu kaybediyorsa kaymayı düzeltmek için [Altyazı Zamanlama Senkronizasyonu](/tr/tools/subtitle-drift-fixer/) aracını kullanın.
