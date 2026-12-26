## Fotoğraf nasıl posterleştirilir?

PNG, JPEG veya WebP biçiminde bir görüntü seçin ya da örneği deneyin. Afiş veya resim çalışması için **kanal başına 4 düzey** ile başlayın. Belirgin şekiller için 2, yüz ayrıntılarını korumak için 8 düzeyi deneyin. İndirmeden önce sonucu gerçek boyutta orijinalle karşılaştırın.

## Görüntüde kaç renk olur?

Kırmızı, yeşil ve mavi değerleri ayrı ayrı en yakın düzeye yuvarlanır. 4 düzeyde her kanal 0, 85, 170 veya 255 değerini alır. Bir RGB pikseli için örnek: `(60, 150, 220)` → `(85, 170, 255)`. Opak piksellerde kanal başına 4 düzeyle **en fazla 64 RGB rengi**, 2 düzeyle en fazla 8 renk elde edilebilir.

Siyah ve beyaz noktalar için [dithering aracını](../image-dithering/) deneyin. Düzenlenebilir yollar elde etmek için [görüntüyü vektörleştirin](../image-vectorizer/).

PNG dosyası orijinal piksel boyutlarını ve saydamlığı korur. Tarayıcının yaptığı yuvarlama, yarı saydam piksellerin RGB değerlerini biraz değiştirebilir. Alfa değeri aynı kalır.
