## Grafik görselinden veri nasıl çıkarılır?

Bir bilimsel makalede X–Y grafiği yayımlanmış ancak kaynak veriler paylaşılmamışsa grafikten veri çıkarabilirsiniz. Araç, çizgi veya dağılım grafiği üzerinde seçtiğiniz noktaların yaklaşık X ve Y koordinatlarını hesaplar. Bu değerlerle şekli yeniden oluşturabilir, sonuçları karşılaştırabilir veya bir modeli sınayabilirsiniz.

1. Eksen etiketleri okunabilen tek bir grafiğin görselini veya ekran görüntüsünü açın. Şekil PDF içindeyse iki ekseni de içeren bir ekran görüntüsü alın.
2. Her eksen için doğrusal veya logaritmik ölçek seçin. Yatay eksende X1 ve X2'yi, dikey eksende Y1 ve Y2'yi işaretleyin. Ardından her ölçek çizgisinin yanında yazan sayıyı girin. Daha doğru sonuç için birbirinden uzak çizgiler seçin.
3. **Nokta seçmeye başla** düğmesine tıklayın. Bir dağılım noktasının merkezine tıklayın veya çizgi boyunca gereken aralıklarla noktalar seçin. Ayrıntıların sıkışık olduğu yerleri yakınlaştırın. Yanlış işaretlediğiniz noktaları tablodan silebilirsiniz.
4. **CSV indir** düğmesine tıklayın. Dosyada `x` ve `y` sütunları bulunur. Satırlar, noktaları seçtiğiniz sırayla yazılır. Verileri yeniden kullanırken eksenlerin ölçü birimlerini ve kaynak şekli not edin.

## Bir eksenin logaritmik olduğu nasıl anlaşılır?

0, 10, 20 ve 30 gibi değerlerin eşit aralıklarla yer alması doğrusal ölçeğe işaret eder. 1, 10, 100 ve 1000 arasındaki mesafeler eşitse ölçek logaritmiktir. Kalibrasyon sırasında eksende yazan değeri, örneğin 100'ü, girin. Logaritmik eksende 10 ile 100'ün tam ortası yaklaşık 31,6'ya karşılık gelir. Örneğin X ekseninde doğrusal, Y ekseninde logaritmik ölçek kullanabilirsiniz.

## Grafikten çıkarılan noktaların doğruluğu neye bağlıdır?

Net bir görsel kullanın ve kalibrasyon işaretlerini birbirinden uzak ölçek çizgilerinin merkezlerine yerleştirin. Kalibrasyondan sonra, hızlı bir kontrol için değerleri bilinen bir ızgara kesişimini seçin ve dışa aktarmadan önce bu noktayı silin. Farklı serilerin çizgileri veya işaretleri üst üste geliyorsa her seri için ayrı bir CSV kullanın. Çıktı, şekilde görülebilen değerlerin bir tahminidir. Tahminlerin orijinal ölçümlere ne kadar yakın olacağını görsel çözünürlüğü, çizgi kalınlığı ve tıkladığınız konumlar belirler.
