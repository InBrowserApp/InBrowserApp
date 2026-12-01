## SVG dış hatlarını DXF’e dönüştürme

Vektör biçimindeki bir `.svg` dosyasını açın, buraya sürükleyip bırakın veya montaj plakası örneğini deneyin. Önizlemede dış hatları ve boyutları kontrol edin, milimetre veya inç seçin ve **DXF indir** düğmesine tıklayın. ASCII DXF dosyası düzenlenebilir çoklu çizgiler içerir. Dosyayı CAD yazılımında açabilir ve tasarımı lazer kesim ya da CNC freze için hazırlayabilirsiniz.

## SVG ölçeği DXF’e nasıl aktarılır?

Dönüştürücü, geometrinin konumunu belirlemek için SVG’nin sayfa boyutunu ve viewBox değerini kullanır. Piksel cinsinden boyutlar, inç başına 96 piksel üzerinden hesaplanır. Örneğin 96 piksel genişliğindeki bir dış hat, 25,4 mm veya 1 inç genişliğinde dışa aktarılır. Ölçü birimini değiştirmek, fiziksel boyutu koruyarak koordinat değerlerini ve DXF dosyasının birim ayarını günceller. İşlemeye başlamadan önce CAD veya kesim yazılımında boyutları kontrol edin.

## Hangi öğeler dönüştürülür?

Yollar, dikdörtgenler, daireler, elipsler, çizgiler ve çokgenler çoklu çizgilere dönüştürülür. SVG gruplarındaki `transform` öznitelikleri uygulanır ve kapalı dış hatlar kapalı kalır. Eğriler kısa, düz parçalarla yaklaşık olarak çizilir. Böylece dosya çoklu çizgilerle çalışan uygulamalarda açılabilir. Önizleme, geometriyi SVG renkleri, dolguları ve çizgi kalınlıkları olmadan gösterir.

SVG dosyasını açmadan önce metinleri ve bağlantılı sembolleri vektör düzenleyicinizde yollara dönüştürün. Raster görüntüler, kırpılmış veya maskelenmiş içerik, iç içe SVG öğeleri ve CSS ile konumlandırılan şekiller atlanır. CSS’ye bağlı geometriyi dahil etmek için düzenleyicinizden yol olarak dışa aktarın. Dışa aktardığınız çizimi [DXF Görüntüleyici](../dxf-viewer/) ile inceleyin veya ters yönde dönüşüm için [DXF’ten SVG’ye Dönüştürücü](../dxf-to-svg-converter/) aracını deneyin.
