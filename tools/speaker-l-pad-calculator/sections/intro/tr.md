## Tweeter için L-pad nasıl hesaplanır?

Aynı test koşullarında tweeter hassasiyeti woofer hassasiyetinden 3 dB yüksekse 3 dB zayıflama ile başlayın. Hoparlör sürücüsünün empedansını girin ve istediğiniz zayıflamayı pozitif bir sayı olarak belirtin. Hesaplayıcı, yükün yalnızca dirençten oluştuğu bir modelde giriş empedansını sürücü empedansına eşit tutan iki direncin değerlerini bulur.

L-pad devresini [hoparlörün frekans ayırıcı devresindeki](../speaker-crossover-calculator/) yüksek geçiren filtrenin çıkışına bağlayın. Soldaki iki daire giriş uçlarını gösterir. R1 direncini sürücüye seri, R2 direncini ise doğrudan sürücünün iki ucu arasına bağlayın. Şemada Z sürücüyü gösterir. L-pad, yüksek geçiren filtrenin yerini tutmaz.

## 8 Ω empedanslı sürücü örneği

6 dB zayıflama için seri direnç yaklaşık 3,99 Ω, paralel direnç ise 8,04 Ω olmalıdır. Devrenin girişine 10 W güç uygulandığında R1 üzerinde yaklaşık 4,99 W, R2 üzerinde yaklaşık 2,50 W ısıya dönüşür. Sürücüye yaklaşık 2,51 W ulaşır.

Elinizdeki parçaları denemek için “Dirençleri kontrol et” seçeneğine geçip gerçek değerleri girin. R1 değeri 4 Ω ve R2 değeri 8 Ω olduğunda aynı sürücünün uçlarındaki gerilim giriş geriliminin yarısıdır. Zayıflama yaklaşık 6,02 dB, giriş empedansı ise 8 Ω olur.

## Formüller ve dirençlerin anma gücü

Desibel cinsinden zayıflama A, sürücü empedansı Z ise gerilim oranı `k = 10^(−A/20)` olur. İdeal direnç değerleri `R1 = Z(1 − k)` ve `R2 = Zk/(1 − k)` formülleriyle bulunur. Diğer değerlerde R2 ile Z’nin paralel bağlantısı bir [gerilim bölücünün](../voltage-divider-calculator/) alt kolunu oluşturur. Giriş empedansını bulmak için bu kolun eşdeğer empedansına R1 değerini ekleyin.

Gerçek sürücü empedansı frekansla değişir. Frekans ayırıcı devrenin ve amplifikatörün gördüğü yükü kontrol edin, frekans tepkisini ölçün ve bileşen toleranslarını hesaba katın. Anma gücü hesaplanan ısıl kayıptan yüksek olan güç dirençleri kullanın ve yeterli soğutma sağlayın. Sıcaklık arttıkça izin verilen gücün ne kadar düşürüleceği konusunda üreticinin talimatlarına uyun.
