## CSS geçiş eğrisi nasıl oluşturulur?

Bir hazır ayar seçin veya iki kontrol noktasını sürükleyin. Koordinatlarını doğrudan da girebilirsiniz. Eğrinizi aynı süre boyunca doğrusal hareketle karşılaştırmak için **Oynat** seçeneğini kullanın. Değeri bir CSS geçişine kopyalayın veya `animation-timing-function` değeri olarak kullanın.

Örneğin `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);`, `transform` değişiminin yavaş başlayıp hızlanmasını ve ardından yavaşlamasını sağlar. Bu eğri `ease-in-out` ile eşdeğerdir. Eğriyi değiştirmeden süreyi ayarlamak için `300ms` değerini değiştirin.

## Grafik nasıl okunur?

Yatay eksen geçen zamanı sürenin bir oranı olarak gösterir. Dikey eksen başlangıç değerinden bitiş değerine ilerlemeyi gösterir. Daha dik bir bölüm daha hızlı değişim demektir. Grafik nesnenin ekrandaki yolunu değil, zamanlamayı açıklar.

Uç noktalar `(0, 0)` ve `(1, 1)` konumlarında kalır. `cubic-bezier(x1, y1, x2, y2)` içindeki dört sayı iki ara kontrol noktasını tanımlar. CSS her iki X koordinatının da 0 ile 1 arasında olmasını gerektirir. Y bu aralığın dışında olabilir. Bir nesnenin hedefini aşıp geri döndüğünü görmek için `cubic-bezier(0.34, 1.56, 0.64, 1)` deneyin. Opaklık gibi sınırlı aralığa sahip özellikler bu etkiyi gizleyebilir.

## Hangi hazır ayarı kullanmalıyım?

Görünüme hızlıca girip yavaşlayarak duran bir öğe için `ease-out` deneyin. Hızlanan bir çıkış için `ease-in` kullanın. Sabit hız için `linear` seçin. Bir arayüzü canlandırırken kullanıcının `prefers-reduced-motion` ayarına uyun. Kartın üzerine gelme etkisi için iki gölge durumunu [CSS kutu gölgesi oluşturucuyla](/tr/tools/css-box-shadow-generator/) tasarlayın.
