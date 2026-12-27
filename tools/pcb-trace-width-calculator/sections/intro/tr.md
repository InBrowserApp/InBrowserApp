## PCB iz genişliği seçimi

Sürekli akımı, bakır kalınlığını ve izin verilen sıcaklık artışını girin. Güç hattını çizmeden önce dış ve iç katmanları karşılaştırın. Mevcut bir izi kontrol etmek için **Akımı bul** seçeneğini seçin ve en dar genişliğini milimetre veya mil olarak girin. Bir mil 0,001 inç veya 0,0254 mm’dir.

Ortam sıcaklığını hedef iz sıcaklığından çıkarın. Kart 40 °C ve hedef iz sıcaklığı 50 °C ise 10 °C girin. Bakır ağırlığı fit kare başına ons olarak verilir. Hazır değerler oz/ft² başına 35 µm kullanır. Üreticiniz farklı bir bitmiş kalınlık belirtiyorsa özel kalınlık seçin.

## 2 A iz örneği

35 µm bakır ve 10 °C artışla tahmini genişlik dış katmanda **0,78144 mm**, iç katmanda **2,0329 mm** olur. Model, yüzey izlerinin ısıyı daha kolay dağıttığını varsayar. Genişliği uygun bir çizim ızgarasına yukarı yuvarlayın ve en dar bölümleri [Gerber görüntüleyicide](../gerber-viewer/) kontrol edin.

## Formül ve sınırlar

Geleneksel IPC-2221 eğri yaklaşımı `I = k × ΔT^0.44 × A^0.725` şeklindedir. I akımı amper, ΔT Santigrat derece, A ise bakır kesit alanını kare mil cinsinden ifade eder. k katsayısı dış katmanlar için 0,048, iç katmanlar için 0,024’tür. Genişliği bulmak için alanı hesaplayıp mil cinsinden bakır kalınlığına bölün.

Hesaplayıcı 400 mil genişlik, dışta 35 A veya içte 17,5 A akım, 10–100 °C artış ya da 0,5–3 oz/ft² bakır aralığı dışında yapılan tahminleri işaretler. Bu aralıklarda bile yakın düzlemler, hava akışı, geçiş delikleri ve kart yapısı sıcaklığı değiştirebilir. Kritik tasarımları IPC-2152 rehberine göre kontrol edin ve gerçek kartı test edin.

Bu ısıl tahmin kabul edilebilir gerilim düşümünü belirlemez. Uzun izler daha fazla bakır gerektirebilir. Bilinen iz direncinden düşümü kontrol etmek için [Ohm kanununu](../ohms-law-calculator/) kullanın.
