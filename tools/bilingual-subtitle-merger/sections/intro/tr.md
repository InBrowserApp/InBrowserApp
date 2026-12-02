## İki dildeki altyazı nasıl birleştirilir?

1. Aynı videoya ait iki altyazı dosyasını seçin. Her iki alana da SRT veya WebVTT dosyası ekleyebilirsiniz.
2. Önce okumak istediğiniz dilin dosyasını **Üst altyazı** alanına ekleyin. Diğer dilin üstte görünmesini isterseniz **Altyazı sırasını değiştir** seçeneğine tıklayın.
3. İki dilli önizlemeyi kontrol edin ve **SRT indir** seçeneğine tıklayın. İki kaynak dosya ve birleştirilmiş altyazı cihazınızda kalır.

## Zamanları örtüşen altyazılar nasıl birleştirilir?

Araç, hangi metinlerin birlikte görüneceğini altyazı zamanlarına göre belirler. Bir altyazı 2. saniyeden 6. saniyeye, diğeri 4. saniyeden 8. saniyeye kadar sürüyorsa 4. ve 6. saniyeler arasında iki dil birden görünür. 2. ve 4. saniyeler arasında yalnızca ilk, 6. ve 8. saniyeler arasında yalnızca ikinci altyazı görünür. Bu, uzun bir altyazı diğer dildeki birkaç kısa altyazıyla örtüştüğünde de geçerlidir.

## Okunaklı altyazı için dosyaları hazırlama

Videonun aynı kurgusuna ait iki altyazı dosyası kullanın ve birleştirmeden önce altyazıları videoyla senkronize edin. SRT dosyası metni ve kalın, italik, altı çizili yazı gibi temel biçimlendirmeleri korur. Konum bilgileri, stil sayfaları ve altyazı bölümlerinin adları kaynak WebVTT dosyasında kalır. Araç, UTF-8 ve BOM işaretli UTF-16 dosyalarını okur ve sonucu UTF-8 olarak kaydeder. Eski bir kodlamadaki dosyayı açmak veya başka bir metin tabanlı altyazı biçimini dönüştürmek için **Altyazı Dönüştürücü** aracını kullanın.
