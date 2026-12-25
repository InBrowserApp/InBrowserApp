## Dosya boyutu sınırına hangi video bit hızı uyar?

**Video bit hızı** seçin, süreyi ve hedef boyutu girin, ardından tüm ses parçalarının toplam bit hızını ayarlayın. Sonucu kbps olarak kodlayıcının ortalama bit hızı ayarına kopyalayın. Sessiz video için sese 0 girin.

Örneğin 10 dakikalık video 600 saniyedir. 150 MB hedef toplam 2000 kbps sağlar. Ses 128 kbps ise video için **1872 kbps** kalır.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Hesaplayıcı kullanılabilir video bit hızını aşağıya, tam kbps değerine yuvarlar. Bir bayt sekiz bittir. Birimler ondalıktır: 1 MB 8000 kilobit, 1 GB 1000 MB ve 1 Mbps 1000 kbps eder.

## Kayıttan önce dosya boyutunu tahmin edin

**Dosya boyutu** seçin ve ortalama video ve ses bit hızlarını girin. Bir saatlik, 8 Mbps video ve 128 kbps ses için tahmini boyut **3657,6 MB** olur.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Değişken bit hızlı videoda ortalama hızları kullanın. Tek başına tepe hızı veya çözünürlük son boyutu öngöremez. Kapsayıcı meta verileri, altyazılar ve kodlayıcı farkları dışa aktarılan dosyayı sınırın üzerine çıkarabilir. Pay bırakın ve son dosyayı kontrol edin.

Mevcut kaydı incelemek için [Medya Bilgisi Görüntüleyici](/tr/tools/media-info-viewer/), tamamlanmış dosyayı küçültmek için [Video Sıkıştırıcı](/tr/tools/video-compressor/) kullanın.
