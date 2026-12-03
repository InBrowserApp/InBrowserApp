## Blu-ray SUP veya PGS altyazılarını OCR ile SRT'ye dönüştürme

1. Blu-ray altyazı parçasından ayrı olarak dışa aktarılmış bir `.sup` veya `.pgs` dosyasını açın. Araç, altyazı görüntülerini ve zaman kodlarını cihazınızda okur.
2. Görüntülerdeki dili seçin ve **Metni tanı** düğmesine basın. Tarayıcı OCR motorunu ve dil verilerini yükler, ardından görüntüleri cihazınızda işler.
3. **Önceki**, **Sonraki** veya **Altyazıya git** seçenekleriyle her görüntüyü kontrol edin ve metni düzeltin. Gözden geçirdiğiniz altyazıları özgün zamanlamayla kaydetmek için **SRT'yi indir** düğmesine basın.

## PGS altyazıları neden metin tanıma gerektirir?

PGS her altyazıyı bir bitmap görüntüsü olarak saklar. Sözcükler görüntüde yer alır, SRT'ye yazılacak karakterlerin ise görüntüden çıkarılması gerekir. OCR her görüntüdeki harfleri okur. Özellikle süslü yazılarda, tabelalarda ve jenerikte yazımı, noktalama işaretlerini ve satır sonlarını kontrol edin. OCR'ın okuyamadığı altyazıları elle yazabilirsiniz. OCR'ı tekrar çalıştırdığınızda boş altyazılar doldurulur, mevcut metin korunur.

## Altyazıların zamanlaması ne olur?

Dönüştürücü, altyazıların ekranda belirme ve kaybolma zamanlarını kaynak dosyadan alır ve SRT dosyasına milisaniye hassasiyetiyle yazar. Örneğin `00:00:01,023` ile `00:00:03,017` arasında gösterilen bir görüntü, dışa aktarılan SRT'de aynı zaman aralığını korur. Metni veya bitiş zamanı olmayan altyazılar atlanır. SRT metni ve zaman kodlarını sakladığı için ekrandaki konum, renkler ve yazı stilleri çıktıya aktarılmaz.
