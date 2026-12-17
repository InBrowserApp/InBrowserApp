## Net bugünkü değer nasıl hesaplanır?

Bugün ödediğiniz ilk yatırım tutarını pozitif sayı olarak girin. Başlangıçta bir maliyet yoksa sıfır yazın. Net nakit akışlarını her satıra bir tutar gelecek şekilde tarih sırasıyla yapıştırın. Dönemlerin süreleri eşittir ve her tahsilat veya ödeme dönem sonunda gerçekleşir. Giderleri eksi işaretiyle yazın. Nakit akışı olmayan her dönem için ayrı bir satıra `0` girin. Tüm tutarlar için aynı para birimini kullanın.

İskonto oranı nakit akışlarının dönemine uygun olmalıdır. Yıllık nakit akışları için yıllık, aylık nakit akışları için aylık oran kullanın. Örneğin her satır bir yılı temsil ediyorsa yıllık %10 oran için `10` girin.

## NBD formülü ve hesaplama örneği

Gelecekteki her nakit akışını `(1 + r)^t` ifadesine bölün. Burada `r` iskonto oranının ondalık gösterimi, `t` ise dönem numarasıdır. Bugünkü değerleri toplayıp ilk yatırım tutarını çıkarın. 0. döneme iskonto uygulanmaz. Araç, tutarları iki ondalık basamağa yuvarlayarak gösterir ve toplamı hesaplarken yuvarlanmamış değerleri kullanır.

Bugün 10.000 değerinde bir makine aldığınızı ve makinenin önümüzdeki üç yılda sırasıyla 3.000, 4.200 ve 6.800 nakit girişi sağlayacağını varsayalım. %10 iskonto oranıyla bu nakit akışlarının bugünkü değeri 11.307,29 olur. Satın alma bedelini çıkardığınızda net bugünkü değer **1.307,29** olur. İngilizce Excel’de eşdeğer formül `=NPV(10%,3000,4200,6800)-10000` şeklindedir. Türkçe Excel’de işlevin adı NBD’dir. İlk yatırım tutarını işlevin dışında çıkarın.

## Sonuç nasıl yorumlanır?

NBD pozitifse seçtiğiniz iskonto oranında beklenen nakit akışlarının bugünkü değeri ilk yatırım tutarını aşar. Negatifse bu tutarı karşılamaz. Sonucun varsayımlarınıza ne kadar duyarlı olduğunu görmek için iskonto oranını artırmayı veya beklenen nakit girişlerini azaltmayı deneyin.

Düzensiz tarihlerdeki ödemeler için Excel’in ANBD işlevini kullanın (İngilizce Excel’de XNPV). Düzenli katkılarla birikiminizin nasıl büyüyebileceğini tahmin etmek için [bileşik faiz hesaplayıcıyı](/tr/tools/compound-interest-calculator/) kullanın.
