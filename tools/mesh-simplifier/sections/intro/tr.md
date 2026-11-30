## STL veya OBJ ağındaki üçgen sayısını azaltma

ASCII veya ikili bir `.stl` dosyasını ya da çokgen yüzler içeren bir `.obj` dosyasını açın veya bırakın. **Korunacak üçgen oranı** değerini ayarlayıp **Ağı sadeleştir** düğmesine tıklayın. %20 hedefi, üçgenlerin yaklaşık beşte birini korumak anlamına gelir. Bu işlem, yoğun bir tarama verisini paylaşmayı veya çok sayıda çokgen içeren bir modeli dilimleme yazılımında ya da düzenleyicide açmayı kolaylaştırabilir.

Araç, şeklin izin verilen sapma sınırı içinde kenarları birleştirir ve açık yüzeylerin sınırlarını korur. Hedef değer bir kılavuzdur. İnce ayrıntılar, keskin köşeler veya açık kenarlar daha fazla üçgen gerektirebilir. Ne kadar geometrinin kaldırıldığını görmek için işlem öncesi ve sonrası üçgen sayılarını karşılaştırın.

## İndirmeden önce şekli karşılaştırma

Aynı açıdan incelemek için **Özgün** ve **Sadeleştirilmiş** görünümleri arasında geçiş yapın. Üçgen sayısının nerede azaltıldığını görmek için **Tel kafes** seçeneğini açın. Modeli döndürün ve küçük delikler, kenarlar veya taranan parçanın dış hatları gibi önemli ayrıntıları kontrol edin.

Sonucu, özgün dosyanın koordinat sisteminde STL veya OBJ olarak kaydedin. OBJ çıktısı üçgen geometrisini içerir. Malzeme atamaları, UV koordinatları ve dokular dışa aktarılmaz. Model cihazınızda işlenir. Ağda delikleri veya diğer topoloji sorunlarını denetlemek için [Ağ Hacmi ve Topoloji Denetleyici](/tools/mesh-inspector/) aracını açın.
