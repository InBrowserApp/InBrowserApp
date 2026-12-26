## Kulaklığım ne kadar güce ihtiyaç duyar?

Kablolu kulaklığınızın hassasiyetini ve nominal empedansını bulun. Teknik özelliklerde yazan hassasiyet birimini seçin. **dB/mW**, 1 miliwattaki ses basınç seviyesini (SPL), **dB/V** ise 1 volt RMS değerindeki seviyeyi gösterir. Birim seçimi girdiğiniz sayının nasıl yorumlandığını belirler. Sonuçta diğer birimdeki eşdeğer değer de gösterilir. Teknik özelliklerde yalnızca dB yazıyorsa ölçümün 1 mW ile mi yoksa 1 V ile mi yapıldığını üreticiye sorun.

Hedef seviyeyi girin ve kısa tepe noktaları için pay ekleyin. Örneğin 80 dB SPL ve 20 dB pay, 100 dB SPL üretebilen bir çıkış gerektirir. Bu bir amfi seçimi örneğidir. Yüksek seviyelere sürekli maruz kalmak işitmeye zarar verebilir.

## Hassasiyetten miliwat ve volta

100 dB/mW ve 32 Ω değerindeki kulaklıkların 100 dB SPL düzeyine ulaşması için **kanal başına 1 mW** gerekir. Bu yaklaşık 0,179 V RMS ve 5,59 mA RMS değerlerine karşılık gelir. Eşdeğer hassasiyet 114,95 dB/V’dir. Aynı empedansta 100 dB/V hassasiyetli kulaklıklar aynı seviye için 1 V RMS veya 31,25 mW gerektirir.

R ohm cinsinden empedans, L ise hedef SPL ile payın toplamı olsun. dB/mW cinsinden S hassasiyeti için P gücünü miliwatt cinsinden hesaplayın. dB/V değeri için S’yi bulmak üzere önce bu değerden `10 × log₁₀(1000 / R)` çıkarın.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## DAC veya kulaklık amfisini karşılaştırma

Sonucu amfinin aynı empedanstaki kanal başına değeriyle karşılaştırın. Yalnızca 32 Ω güç değeri, amfinin 300 Ω yükte sağladığı gerilimi göstermez. Gerilim ve akım seçilen seviye için RMS eşdeğerleridir. Anlık dalga tepeleri daha yüksek olabilir.

Tahmin kulaklığı dirençli yük olarak ele alır. Empedans ve hassasiyet frekansa, oturuşa ve ölçüm yöntemine göre değişebilir. Sonuç gerçek maruziyeti ölçemez veya ses düğmesinin konumunu öngöremez. Elektrik değerlerini kontrol etmek için [Ohm kanunu hesaplayıcısını](/tr/tools/ohms-law-calculator/), bağımsız ses seviyelerini birleştirmek için [desibel hesaplayıcısını](/tr/tools/decibel-calculator/) kullanın.
