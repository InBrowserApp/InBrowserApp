## Enstantane açısı ile enstantane hızı arasında dönüşüm

Kameranın kayıt kare hızını seçin. Pozlama süresini bulmak için enstantane açısını girin veya açıyı bulmak için enstantane hızını seçip `1/50` gibi bir kesir girin. Karşılaştırma, kare hızı değiştiğinde aynı açının nasıl korunacağını gösterir. Kamerada mevcut en yakın ayarı kullanın; tam hız yoksa gerçek açıyı kontrol edin.

Dönen film obtüratörü her kareyi dereceyle ölçülen bir açıklıktan pozlar. Dijital kameralar da her kare aralığının ne kadarında ışık toplandığını belirtmek için aynı kavramı kullanır.

- Saniye cinsinden pozlama süresi = enstantane açısı ÷ (360 × saniyedeki kare sayısı).
- Enstantane açısı = saniye cinsinden pozlama süresi × saniyedeki kare sayısı × 360.

24 fps hızında `1/50` saniye 172,8° verir. 25 fps hızında aynı süre 180° verir. 360° açı bir kare aralığının tamamını kapsar ve bu hesaplamanın üst sınırıdır. Kameranın sensör okuması kullanılabilir en uzun pozlamayı sınırlayabilir.

## 180° enstantane kuralı ne anlama gelir?

180° açıda obtüratör her kare aralığının yarısı boyunca açıktır. 24 fps hızında bu `1/48` saniye, yaklaşık 20,83 ms; 60 fps hızında `1/120` saniyedir. Ağır çekim için 120 fps kaydedip 24 fps oynatıyorsanız hesaplayıcıda **120 fps** kullanın. 180° açı bu durumda `1/240` saniye gerektirir.

Daha küçük açı hareket bulanıklığını ve gelen ışığı azaltır. Daha büyük açı aynı kare hızında bulanıklığı artırır. 180° kuralı bir başlangıç noktasıdır. LED karartması ve şebekeye bağlı ışıklar 180° açıda bile titremeye neden olabileceğinden gerçek ışık altında deneme yapın.

## Kesirli kare hızları

23,976, 29,97 ve 59,94 fps hazır ayarları sırasıyla `24000/1001`, `30000/1001` ve `60000/1001` fps kullanır. Özel kare hızı girilen sayıyı kullanır. Örneğin 23,976 hazır ayarında 180° yaklaşık `1/47,952` saniye verir.

Kare numaralarını zaman çizelgesi konumlarına dönüştürmek için [SMPTE zaman kodu hesaplayıcısını](/tr/tools/timecode-calculator/) kullanın. Seçtiğiniz enstantane hızında görüntü çok parlaksa [ND filtre hesaplayıcısı](/tr/tools/nd-filter-calculator/) filtrenin ne kadar ışık geçirdiğini gösterir.
