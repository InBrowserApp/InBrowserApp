## Hangi 555 zamanlayıcı modu kullanılmalı?

LED flaşör veya ses üreteci gibi tekrarlanan bir sinyal için **Kararsız**, tetiklemeden sonra tek bir darbe için **Tek kararlı** modu seçin. Dirençleri ve zamanlama kondansatörünün değerini girip birimlerini seçin. Grafik, 3 numaralı bacakta ideal çıkışı gösterir. Görev döngüsü, çıkışın her periyotta yüksek kaldığı sürenin yüzdesidir.

## Kararsız modda frekans ve görev döngüsü

Klasik NE555 osilatöründe RA pozitif beslemeyi 7 numaralı deşarj bacağına bağlar. RB, 7 numaralı bacağı birbirine bağlı 2 ve 6 numaralı bacaklara bağlar. Kondansatör bu birleşim noktasından toprağa bağlanır. İki direnç üzerinden besleme geriliminin üçte birinden üçte ikisine kadar şarj olur ve RB üzerinden deşarj olur.

Direnç ohm, kapasite farad cinsindeyse süreler saniyedir. Yüksek süre `ln(2) × (RA + RB) × C`, düşük süre `ln(2) × RB × C` değerindedir. Toplamları periyodu, periyodun tersi frekansı verir. Yüksek süreyi periyoda bölerek görev oranını bulun.

**10 kΩ, 47 kΩ ve 10 µF** için yüksek süre yaklaşık 395.1 ms, düşük süre 325.8 ms olur. Frekans **1.387 Hz**, görev döngüsü **54.81%** olur. Pozitif dirençlerle şarj daha uzun sürdüğünden görev döngüsü her zaman %50'yi aşar.

## Tek kararlı modda darbe genişliği

Tek darbe modunda bir direnç beslemeyi 6 ve 7 numaralı bacaklara, kondansatör ise bu noktayı toprağa bağlar. 2 numaralı bacaktaki kısa bir düşük darbe zamanlamayı başlatır. Kondansatör sıfırdan besleme geriliminin üçte ikisine kadar şarj olur. Çıkış darbesi `ln(3) × R × C` sürer; bu genellikle `1.1 × R × C` olarak yuvarlanır. 10 kΩ ve 10 µF ile süre yaklaşık **109.86 ms** olur.

Bu tahminler ideal eşikler ve yönlendirme diyotları olmayan standart devre varsayar. Bileşen toleransları, kondansatör kaçağı ve anahtarlama gecikmeleri gerçek süreyi etkiler. Bileşenin veri sayfasını kontrol edin. Kondansatör gerilimini incelemek için [RC zaman sabiti hesaplayıcısını](../rc-time-constant-calculator/), akım sınırlama direnci seçmek için [LED direnç hesaplayıcısını](../led-resistor-calculator/) kullanın.
