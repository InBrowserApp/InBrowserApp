## PNG sprite’ları bir doku atlasında paketleyin

**Sprite’ları paketle** seçeneğini açın ve tek tek durağan PNG görselleri ekleyin. Sprite boyutları farklı olabilir. Araç bunları özgün piksel ölçeğinde birbirine yakın yerleştirir, saydamlıklarını ve yönlerini korur. Komşu sprite’lar arasında boşluk bırakmak için **Sprite aralığı (px)** değerini ayarlayıp atlas önizlemesini ve boyutlarını kontrol edin.

## Sprite sayfasını ızgara veya koordinatlarla bölün

**Sayfayı böl** seçeneğini açıp bir PNG atlası seçin. Eşit boyutlu hücreler için **Izgara** seçeneğini kullanın, ardından satır ve sütun sayılarını girin. Görselde bulunan hücre aralığını veya dış kenar boşluğunu da girin. Kaydetmeden önce çizilen kare sınırlarını kontrol edin. Düzensiz yerleşimlerde **Atlas JSON** seçeneğine geçin ve bu aracın ürettiği dosya gibi eşleşen bir koordinat dosyası ekleyin. Desteklenen JSON Hash yapısı döndürülmemiş ve kırpılmamış sprite’ları tanımlar.

## Atlası veya çıkarılan PNG dosyalarını kaydedin

Atlasın PNG ve JSON dosyalarını birlikte almak için **Atlası ZIP olarak indir** seçeneğini kullanın. JSON, uyumlu oyun motorunun her sprite’ı adıyla bulabilmesi için piksel cinsinden koordinat ve boyut bilgilerini içerir. **Sprite’ları ZIP olarak indir** seçeneği her kareyi ayrı bir PNG olarak kaydeder. Dosya adları JSON’dan veya ızgaranın okuma sırasından alınır. Araç durağan sprite sayfalarını destekler ve dosyalar tarayıcınızda işlenir.
