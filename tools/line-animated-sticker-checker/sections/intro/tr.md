## LINE animasyonlu çıkartması nasıl kontrol edilir?

Hangi koşulların karşılandığını ve hangi değerlerin düzeltilmesi gerektiğini görmek için bir animasyonlu PNG seçin. Çıkartmayı hareketli görmek için **Animasyonu oynat**, durağan görseli görmek için **İlk kareyi göster** düğmesine basın. Kontroller tarayıcınızda yapılır.

## LINE animasyonlu çıkartmaları için APNG koşulları

- **Biçim ve boyut.** RGB veya RGBA renk biçiminde, en fazla 1 MB boyutunda bir animasyonlu `.png` gönderin. Çıkartmanın tuvali en fazla **320 × 270 piksel** olabilir. En az bir kenar **270 piksel** veya daha uzun olmalıdır. 320 × 240 piksellik dosya uygundur. 256 × 256 piksellik dosya fazla küçük kalır.
- **Kareler ve süre.** **5–20 kare** ve **1–4 oynatma** kullanın. Her oynatma tam olarak 1, 2, 3 veya 4 saniye sürmeli, tüm oynatmalar toplamda 4 saniyeyi geçmemelidir. Örneğin 100 ms süreli 10 kare, bir saniyelik animasyon oluşturur. Dört oynatma toplam dört saniye sürer. En az iki kare gözle görülür biçimde farklı olmalıdır.
- **Şeffaf arka plan.** Araç, görüntülenen her karede tamamen şeffaf pikseller arar. Çizimin çevresindeki alanın gerçekten şeffaf olduğunu önizlemeden kontrol edin. LINE, Çıkartma Mağazası'nda ilk kareyi durağan görsel olarak gösterir. Tek başına anlaşılır bir kare seçin.

Bu kontroller tek bir çıkartma görseli için geçerlidir. Ana görsel, sohbet sekmesi simgesi, çıkartma setinin tamamı ve içerik incelemesi için [LINE Creators Market yönergelerine](https://creator.line.me/en/guideline/animationsticker/) ve [ayrıntılı oynatma kurallarına](https://creator.line.me/en/guideline/animationsticker/detail/) bakın.

## APNG dosyası hâlâ 1 MB'tan büyükse ne yapmalı?

Pikselleri ve kare sürelerini koruyarak dosya boyutunu 1 MB veya altına indirmek için [APNG sıkıştırma aracını](/tr/tools/apng-compressor/) deneyin.

Animasyon düzenleyicisinde ayrıntılı efektleri, renk geçişlerini veya geniş hareketli bölgeleri sadeleştirin. Kare sayısını azaltmayı deneyin. En az beş kare bırakın ve uygun oynatma süresini sağlamak için kare sürelerini ayarlayın. Şeffaf arka planla RGB veya RGBA biçiminde dışa aktarın ve dosyayı yeniden kontrol edin. Kaynağınız GIF ise [GIF'ten APNG'ye dönüştürücüyle](/tr/tools/gif-to-apng-converter/) başlayın. Kareleriniz ayrı görseller hâlindeyse [APNG oluşturucuyu](/tr/tools/apng-maker/) kullanın.
