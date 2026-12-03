## APNG dosyası nasıl sıkıştırılır?

`.png` veya `.apng` uzantılı bir animasyonlu PNG seçin. Araç, dosya açılır açılmaz onu kontrol eder ve animasyonu kareli bir zeminde önizler. Dosyayı optimize etmek için **APNG'yi sıkıştır** düğmesini seçin, ardından orijinal ve sıkıştırılmış boyutları karşılaştırın. Sonucu LINE'ın istediği uzantıyla kaydetmek için **PNG indir** düğmesini kullanın. Dosya tarayıcınızda işlenir.

APNG (animasyonlu PNG) birden çok kare içerir ve hem şeffaf arka planları hem de yarı şeffaf, yumuşak kenarları koruyabilir. Kayıpsız sıkıştırma, pikselleri, tuval boyutunu, kare sürelerini ve oynatma sayısını koruyarak görüntü verilerini yeniden paketler. Dosya zaten iyi optimize edilmişse araç orijinali korur ve PNG kopyasını indirmenize olanak tanır.

## LINE animasyonlu çıkartmaları için APNG koşulları

- **Biçim ve boyut.** RGB veya RGBA renk biçiminde, en fazla 1 MB boyutunda bir animasyonlu `.png` gönderin. Çıkartmanın tuvali en fazla **320 × 270 piksel** olabilir. En az bir kenar **270 piksel** veya daha uzun olmalıdır. 320 × 240 piksellik dosya uygundur. 256 × 256 piksellik dosya fazla küçük kalır.
- **Kareler ve süre.** **5–20 kare** ve **1–4 oynatma** kullanın. Her oynatma tam olarak 1, 2, 3 veya 4 saniye sürmeli, tüm oynatmalar toplamda 4 saniyeyi geçmemelidir. Örneğin 100 ms süreli 10 kare, bir saniyelik animasyon oluşturur. Dört oynatma toplam dört saniye sürer. En az iki kare gözle görülür biçimde farklı olmalıdır.
- **Şeffaf arka plan.** Araç, görüntülenen her karede tamamen şeffaf pikseller arar. Çizimin çevresindeki alanın gerçekten şeffaf olduğunu önizlemeden kontrol edin. LINE, Çıkartma Mağazası'nda ilk kareyi durağan görsel olarak gösterir. Tek başına anlaşılır bir kare seçin.

Bu kontroller tek bir çıkartma görseli için geçerlidir. Ana görsel, sohbet sekmesi simgesi, çıkartma setinin tamamı ve içerik incelemesi için [LINE Creators Market yönergelerine](https://creator.line.me/en/guideline/animationsticker/) ve [ayrıntılı oynatma kurallarına](https://creator.line.me/en/guideline/animationsticker/detail/) bakın.

## APNG dosyası hâlâ 1 MB'tan büyükse ne yapmalı?

Animasyon düzenleyicisinde ayrıntılı efektleri, renk geçişlerini veya geniş hareketli bölgeleri sadeleştirin. Kare sayısını azaltmayı deneyin. En az beş kare bırakın ve uygun oynatma süresini sağlamak için kare sürelerini ayarlayın. Şeffaf arka planla RGB veya RGBA biçiminde dışa aktarın ve dosyayı yeniden kontrol edin. Kaynağınız GIF ise [GIF'ten APNG'ye dönüştürücüyle](/tr/tools/gif-to-apng-converter/) başlayın. Kareleriniz ayrı görseller hâlindeyse [APNG oluşturucuyu](/tr/tools/apng-maker/) kullanın.
