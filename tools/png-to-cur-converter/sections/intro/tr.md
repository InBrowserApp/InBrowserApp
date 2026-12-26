## PNG’den Windows imleci nasıl oluşturulur?

Saydam arka planlı bir PNG seçin. Standart bir işaretçi için 32 × 32 pikselle başlayın veya daha büyük bir tasarım için 48 ya da 64 piksel deneyin. Dönüştürücü, görselin tamamını bir karenin ortasına yerleştirir ve kısa kenara saydam boşluk ekler. İşaretçi çok küçük görünüyorsa önce [boş kenarları kırpın](../transparent-image-trimmer/).

Büyütülmüş önizlemede okun ucunu veya artı işaretinin merkezini seçin. Hizalamayı kontrol etmek için fareyi deneme alanının üzerine getirin, ardından sabit `.cur` dosyasını indirin. Görsel tarayıcınızda kalır.

## Tıklama noktası nereye yerleştirilmeli?

Tıklama noktası, Windows’un tıklamalar için kullandığı tek pikseldir. Koordinatlar sol üstte (0, 0) noktasından başlar. X sağa, Y aşağıya doğru artar. Örneğin ok ucu sol kenardan dört, üst kenardan iki piksel uzaktaysa X değerini 4, Y değerini 2 olarak ayarlayın. 32 × 32 boyutlu bir imleçte her koordinat 0 ile 31 arasındadır.

## CUR dosyası Windows’ta nasıl kullanılır?

Dosyayı kalıcı bir konuma kaydedin. **Win + R** tuşlarına basın, `main.cpl` yazın ve **Pointers** (İşaretçiler) sekmesini açın. **Normal Select** (Normal Seçim) gibi bir rol seçin, **Browse** (Gözat) ile CUR dosyanızı açın ve **Apply** (Uygula) düğmesine tıklayın. Windows, görüntü ve erişilebilirlik ayarlarına göre işaretçiyi ölçeklendirebilir.

Bir PNG veya ICO dosyasını yeniden adlandırmak tıklama noktası eklemez. Uygulama simgeleri için [ICO dönüştürücüyü](../image-to-ico/) kullanın. Hareketli işaretçiler farklı bir biçim olan ANI kullanır.
