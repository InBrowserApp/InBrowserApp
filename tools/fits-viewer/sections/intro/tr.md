## FITS görüntüsü açma

**FITS dosyası aç** seçeneğini kullanın veya bir `.fits`, `.fit` ya da `.fts` dosyasını görüntüleyiciye bırakın. FITS, astronomik gözlemleri saklamak için kullanılan standart bir biçimdir. Tek bir dosya, bilimsel görüntü, belirsizlik görüntüsü veya tablo gibi birden fazla başlık/veri birimi (HDU) içerebilir. Hubble Uzay Teleskobu'ndan bir gözlem açmak için **Örneği dene** seçeneğini kullanın. Kendi dosyanız tarayıcınızda kalır. [NASA'dan Hubble NICMOS örneği](https://fits.gsfc.nasa.gov/fits_samples.html)

## Gri tonlama aralığını ayarlama

**Otomatik aralık**, görüntülenen piksellerin 1. ve 99. yüzdelik dilimlerinden siyah ve beyaz noktalarını tahmin eder. Daha geniş bir aralık için **Tam aralık** seçeneğini kullanın. Daha dar bir aralıktaki ayrıntıları ortaya çıkarmak için kendi **Siyah noktası** ve **Beyaz noktası** değerlerinizi girin. Bu değerler, varsa `BSCALE` ve `BZERO` ile tanımlanan piksel ölçeğini kullanır. **Doğrusal** germe, piksel değerindeki eşit değişimlere eşit parlaklık adımları karşılık getirir. **Asinh** ise daha parlak değerleri sıkıştırırken sönük yapılara daha fazla alan ayırır.

## FITS başlığını veya görüntü küpünü inceleme

Birincil veriler ve uzantılar arasında geçiş yapmak için bir **HDU** seçin. Gözlem bilgilerini ve `OBJECT`, `EXPTIME`, `BUNIT` veya WCS anahtar sözcükleri gibi üst verileri bulmak için **FITS başlığı** bölümünü açın. Üç boyutlu bir küpte gezinmek için **Görüntü düzlemi** seçeneğini kullanın. Görüntü önizlemeleri sıkıştırılmamış iki ve üç boyutlu FITS görüntü verilerini destekler. Büyük görüntüler önizlemeye sığmaları için örneklenir. Tablo ve karo sıkıştırmalı HDU'lar başlıkları üzerinden incelenebilir. [FITS biçim standardı](https://fits.gsfc.nasa.gov/fits_standard.html)
