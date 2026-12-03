## ZPL kargo etiketlerini yazdırmadan önce önizleyin

ZPL (Zebra Programming Language), termal yazıcının basacağı metinleri, barkodları ve grafikleri tanımlar. Kargo veya depo sisteminizden dışa aktardığınız `.zpl` ya da `.txt` dosyasını açın veya kodu doğrudan yapıştırın. 4 × 6 inç boyutlarında bir kargo etiketi denemek için **Örneği yükle** seçeneğini kullanın. Dosya ve etiketleriniz cihazınızda, tarayıcı içinde işlenir.

## Etiket boyutunu ve yazıcı çözünürlüğünü ayarlayın

Rulodaki etiketin genişliğini ve yüksekliğini inç veya milimetre cinsinden girin, yazıcı çözünürlüğünü seçin ve **Etiketleri önizle** düğmesine basın. Örneğin 203 DPI çözünürlükte 4 × 6 inçlik bir etiket 812 × 1.218 baskı noktasına karşılık gelir. ZPL konumları nokta cinsinden belirtilir. Aynı kod, 300 DPI çözünürlükte farklı bir alan kaplayabilir.

Barkodların ve metnin beyaz etiket alanına sığdığını kontrol edin. İçerik kenara dayanıyorsa seçilen etiket boyutuna, yazıcı çözünürlüğüne ve ardından `^FO` (alan başlangıcı), `^PW` (baskı genişliği) ve `^LL` (etiket uzunluğu) gibi komutlara bakın. Yalnızca yazıcıda saklanan yazı tiplerini, grafikleri veya şablonları kullanan etiketler önizlemede farklı görünebilir.

## ZPL’yi etiket boyutunda PDF’ye dönüştürün

Önizlemeyi kontrol ettikten sonra **PDF indir** düğmesine basın. PDF’de her etiket, girdiğiniz fiziksel ölçülerde ayrı bir sayfaya yerleştirilir. PDF’yi yazdırırken bu ölçüleri korumak için yazdırma penceresinde **Gerçek boyut** veya **%100** seçeneğini kullanın. Dosyada birden fazla etiket varsa PDF’yi indirmeden önce önizlemedeki düğmelerle her birini kontrol edin.
