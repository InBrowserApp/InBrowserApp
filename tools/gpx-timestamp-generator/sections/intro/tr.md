## GPX izine zaman damgaları nasıl eklenir?

Bir harita düzenleyicisinde çizilen iz, zamanları olmayan konumlar içerebilir. Yolculuğu bir oynatma uygulamasında önizlemek için GPX dosyasını açın, başlangıcı UTC olarak ayarlayın ve ortalama hız veya toplam süreyi girin. Tahmini bitişi kontrol edip yeni dosyayı indirin. Zaman damgaları simülasyondur ve kaydedilmiş bir yolculuğu geri getiremez.

Örneğin 6 km’lik bir iz 12 km/sa hızla 30 dakika sürer. 09:00 UTC’de başlandığında izin 2 km noktasına 09:10’da, bitişe 09:30’da ulaşılır. 30 dakika girmek aynı zamanları verir.

## Zamanlar nasıl dağıtılır?

Her nokta, o ana kadar gidilen mesafeyle orantılı bir geçen süre payı alır. Mesafe, yükseklik dikkate alınmadan ardışık noktalar arasındaki büyük çember yayını izler. Birbirine yakın noktalar daha kısa zaman aralıkları alır. Aynı konumdaki noktalar bir zaman damgasını paylaşabilir ve zamanlar milisaniyeye yuvarlanır.

İzler ve bölümler dosya sırasıyla ilerler. Yeni bölüm, önceki bittiğinde başlar ve aradaki boşluğa mesafe eklenmez. Tahmin duraklama veya hız değişikliği içermez.

## Dosyada ne değişir?

İndirilen dosya her iz noktasına (`trkpt`) zaman ekler veya mevcut zamanı değiştirir. Yükseklikleri, uzantıları, rotaları ve yol noktalarını korur. Özgün dosya cihazınızda kalır. Kopya hâlâ konum verisi içerir. Özel bölümleri kaldırmak için [GPX iz kırpıcıyı](../gpx-track-trimmer/) kullanın.

İzin aralıkları zaten doğruysa ancak saat yanlışsa bu aralıkları korumak için [GPX zaman kaydırıcıyı](../gpx-time-shifter/) kullanın.
