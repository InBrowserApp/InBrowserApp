## dBu ve dBV volta nasıl dönüştürülür?

Bir ses arabiriminin çıkış seviyesini mikser veya amfinin giriş özellikleriyle karşılaştırın. Seviyeyi özgün biriminde girin. Ölçümden geriye doğru hesaplamak için RMS gerilimini düzenleyin.

Her iki ölçek de gerilim oranlarını açıklar. Bu dönüştürücü yaygın yuvarlanmış referansları kullanır: **0 dBu için 0,775 V RMS** ve **0 dBV için 1 V RMS**. Bazı teknik özellikler dBu için yaklaşık 0,7746 V tarihsel referansını kullanır; bu nedenle son basamaklar farklı olabilir.

- dBu için `V RMS = 0,775 × 10^(dBu / 20)` kullanın.
- dBV için `V RMS = 10^(dBV / 20)` kullanın.
- Gerilimden dönüşüm için `seviye = 20 × log₁₀(V RMS / referans)` kullanın. Sıfır voltun sonlu bir desibel seviyesi yoktur.

## +4 dBu ile −10 dBV arasındaki fark nedir?

Profesyonel nominal hat seviyesi **+4 dBu** yaklaşık **1,228 V RMS**’dir. Yaygın tüketici seviyesi **−10 dBV** yaklaşık **0,316 V RMS**’dir. Referans gerilimleri farklı olduğundan fark yaklaşık **11,79 dB**’dir. Kırpılmayı değerlendirirken maksimum giriş seviyesini ayrıca kontrol edin.

## Osiloskopta sinüs dalgasını okuma

Sıfır merkezli sinüs dalgasında tepe gerilimi, RMS geriliminin `√2` katıdır. Tepeden tepeye gerilim, tepe değerinin iki katıdır. **2 Vpp** sinüs dalgasının tepesi **1 V**, RMS gerilimi yaklaşık **0,707 V**’tur. Müzik ve diğer dalga biçimlerinde tepe/RMS oranı farklı olabilir.

Dijital dBFS okumalarını analog gerilime çevirmek için arabirimin kalibrasyon değeri gerekir. dB SPL cinsinden ses basıncı da dönüştürücüye bağlıdır. Dirençli yükte gücü tahmin etmek için RMS gerilim ve dirençle [Ohm kanunu hesaplayıcısını](/tr/tools/ohms-law-calculator/) kullanın. Kulaklık hassasiyeti ve dinleme seviyeleri için [kulaklık gücü hesaplayıcısına](/tr/tools/headphone-power-calculator/) bakın.
