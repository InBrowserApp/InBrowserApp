## Eşdeğer kapasite nasıl hesaplanır?

Her kondansatörün üzerinde yazan değeri girin ve birimini seçin. Her ek bileşen için bir satır ekleyin. İki sonuç birlikte güncellenir ve aynı parçaları bağlamanın iki yolunu karşılaştırabilirsiniz. Seramik bir kondansatör `104` olarak işaretlenmişse [kondansatör kodu hesaplayıcı](../capacitor-code-calculator/) bunu 100 nF olarak çözer.

Örneğin 100 nF ve 0,1 µF eşittir çünkü 1 µF, 1000 nF değerindedir. Bu iki kondansatör seri bağlandığında **50 nF**, paralel bağlandığında **200 nF** elde edilir. Bu bilgi bir [RC zamanlama devresi](../rc-time-constant-calculator/) için parça seçerken yararlıdır.

## Hangi formül kullanılır?

Elle hesaplarken tüm değerler için aynı birimi kullanın.

- **Seri bağlantıda** kondansatörler aralarında dallanma olmayan tek bir yol oluşturur. Kapasitelerin terslerini toplayın ve toplamın tersini alın. İki kondansatör için `C = C1 × C2 / (C1 + C2)`. Sonuç en küçük kapasiteden daha küçüktür.
- **Paralel bağlantıda** her kondansatör aynı iki düğüm arasına bağlanır. Kapasiteler doğrudan toplanır, yani `C = C1 + C2 + …`. Sonuç en büyük kapasiteden daha büyüktür.

Karma bir devrede tamamen seri veya paralel bağlı bir grubu eşdeğer kapasitesiyle değiştirin. Ardından kalan gruplar için işlemi tekrarlayın.

## Anma gerilimleri toplanabilir mi?

Bu hesaplayıcı ideal kapasiteleri kullanır ve güvenli çalışma gerilimini belirlemez. Paralel bağlantıda her bileşene uygulanan gerilimin tamamı düşer. Seri bağlantıda kapasite ve kaçak akım farkları nedeniyle gerilim eşit dağılmayabilir. Devreyi kurmadan önce bileşenlerin veri sayfalarını kontrol edin.
