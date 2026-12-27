## Kapasitif ve endüktif reaktans nasıl hesaplanır?

**Kondansatör** veya **Bobin** seçin, aradığınız büyüklüğü belirleyin ve bilinen iki değeri girin. Sinüzoidal bir sinyal için reaktans, bir bileşenin enerji depolayıp geri vererek alternatif akıma gösterdiği karşı koymayı ifade eder. Büyüklüğü ohm (Ω) cinsinden ölçülür.

- **Kondansatör** — `X_C = 1 / (2πfC)`. 100 nF kondansatörün reaktansı 1 kHz'de yaklaşık 1.591,55 Ω, 10 kHz'de ise yalnızca 159,15 Ω'dur. 104 gibi bir işareti okumak için [kondansatör kodu hesaplayıcısını](../capacitor-code-calculator/) kullanın.
- **Bobin** — `X_L = 2πfL`. 10 mH bobinin reaktansı 1 kHz'de yaklaşık 62,83 Ω, 10 kHz'de ise 628,32 Ω'dur.

Formüllerde frekans `f` hertz, kapasite `C` farad ve endüktans `L` henri cinsindendir. Her değerin yanındaki birimi kontrol edin. Bir mikrofarad (µF) 1.000 nanofaraddır (nF).

## Bileşen değerini veya frekansı bulun

Örneğin 1 kHz'de 100 Ω kapasitif reaktans elde etmek için **Kapasite** seçin ve bu iki değeri girin. Gereken kapasite yaklaşık 1,592 µF'dir. Aynı frekansta aynı reaktans büyüklüğü için bobinin yaklaşık 15,92 mH olması gerekir.

Frekansı bulmak için kondansatörde `f = 1 / (2πCX_C)`, bobinde ise `f = X_L / (2πL)` kullanın.

## Kondansatör empedansında neden eksi işareti vardır?

Hesaplayıcı pozitif büyüklükleri kullanır. Yaygın fazör gösteriminde kondansatör empedansı `Z = −jX_C`, bobin empedansı ise `Z = +jX_L` olur. Sanal birim `j`, çeyrek çevrimlik faz kaymasını ifade eder. Seri devrede bu zıt reaktanslar birbirini dengeleyebilir. Rezonansı [RC ve RLC Bode diyagramı hesaplayıcısıyla](../rc-rlc-bode-plot/) inceleyin.

Kararlı doğru akım durumunda ideal kondansatör açık devre, ideal bobin ise kısa devre gibi davranır. Buraya pozitif bir frekans girin. Gerçek bileşenlerin özellikle öz rezonans yakınında direnç ve parazitik etkileri vardır. Fiziksel bir bileşen seçerken üreticinin empedans eğrisini kontrol edin.
