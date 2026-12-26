## Stok harcamalarının büyük kısmını hangi ürünler oluşturuyor?

ABC stok analizi, ürünleri aynı dönemdeki kullanım değerine göre sıralar. Yıllık bir inceleme için her SKU'nun yıllık kullanılan miktarını birim maliyetiyle çarpın. Maliyet yıl içinde değiştiyse kullanılan birimlerin gerçek maliyetlerini toplayıp toplamı SKU'nun yanına yapıştırın. Tek bir para birimi ve her SKU için bir satır kullanın.

Bir elektronik tablodan iki veya üç sütun kopyalayın. Elle giriş yaparken her satıra `P-01;30;20` gibi bir ürün yazın. Bu ürünün değeri 600'dür. Satış analizi için bunun yerine her SKU'yu ve gelirini yapıştırın. Gelir ve kullanım maliyeti farklı soruları yanıtlar, bu yüzden bunları ayrı analiz edin.

## ABC eşikleri nasıl çalışır?

Değerler 600, 200, 150 ve 50 olduğunda toplam 1.000'dir. İlk iki SKU %80'e ulaşır ve A sınıfını oluşturur. Üçüncü SKU kümülatif payı %95'e çıkarır ve B sınıfına girer. Son %5 ise C sınıfına aittir.

Varsayılan %80 ve %95 hedefleri SKU sayısını değil, değeri ifade eder. Her grup, **kendisinden önceki** kümülatif payın belirlediği sınıfta başlar. Eşit değerli ürünler birlikte kalır, bu nedenle bir sınıf hedefini aşabilir veya boş kalabilir. Değeri sıfır olan ürünler C sınıfına girer. Sınıflandırmada yuvarlanmamış tutarlar kullanılır.

## Sıralanmış listeyi kullanma

A sınıfı, daha sık sayım ve maliyet incelemesi için bir başlangıç noktasıdır. Kritik yedek parçaları ayrıca kontrol edin, çünkü ucuz bir parça bile üretimi durdurabilir. Bir SKU'nun stokunu ne zaman yenileyeceğinizi belirlemek için [yeniden sipariş noktası hesaplayıcısını](../reorder-point-calculator/), sipariş miktarını tahmin etmek için [ekonomik sipariş miktarı hesaplayıcısını](../eoq-calculator/) kullanın. Kümülatif bir grafik için SKU ve değer sütunlarını [Pareto grafiği oluşturucusuna](../pareto-chart-maker/) yapıştırın.
