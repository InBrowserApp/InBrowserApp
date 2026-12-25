## Fotoğraflara tarih nasıl eklenir?

Bir veya daha fazla sabit JPEG, PNG veya WebP fotoğraf seçin. Önizleme, varsa her fotoğrafın orijinal çekim tarihini kullanır. Köşe, metin boyutu ve renk seçin; ardından saati dahil edip etmeyeceğinize karar verin. İşaretin yüzleri ve önemli ayrıntıları kapatmadığını kontrol etmek için fotoğraflar arasında geçiş yapın.

Seçili fotoğrafı veya tüm grubu ZIP olarak indirin. Örneğin üç günlük bir gezide her fotoğrafın kamera tarihini koruyup tümüne aynı stili uygulayın. Tek bir etkinliğin taramaları için bir tarih girip gruba uygulayın.

## Tarih nereden gelir?

Araç `DateTimeOriginal` EXIF alanını okur. Kameradaki `2024:06:15 18:30:12` değeri **2024-06-15 18:30** olarak görünebilir. Tarayıcınız başka bir saat diliminde olsa bile saat kamera saatinde kalır. Kameranın saati yanlışsa dışa aktarmadan önce tarih veya saati düzenleyin.

Mesajlaşma uygulamaları ve ekran görüntüleri genellikle çekim tarihini içermez. Dosya değiştirilme tarihi yalnızca kopyalandığı gün olabilir; bu yüzden araç eksik tarihleri boş bırakır. Orijinal meta verileri incelemek için [EXIF görüntüleyiciyi](/tr/tools/exif-viewer/) kullanın.

## İndirilen kopyada ne değişir?

Tarih işareti görüntü piksellerinin parçası olur. Orijinal değişmez. Kopya gösterilen boyutları ve yönü korur. JPEG fotoğraflar JPEG olarak yeniden kodlanır; bu kaliteyi biraz azaltabilir. PNG ve WebP girdileri saydamlığı korunan PNG kopyaları oluşturur. Orijinal meta veriler kopyalanmaz. Ad, telif bildirimi veya logo için [görsel filigran aracını](/tr/tools/image-watermark/) kullanın.
