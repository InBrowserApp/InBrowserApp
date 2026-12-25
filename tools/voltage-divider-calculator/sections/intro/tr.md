## Gerilim bölücü nasıl hesaplanır

Bilinmeyen değeri seçin. Giriş gerilimini ve iki direnci veya hedef çıkış gerilimini ve bir direnci girin. R1, kaynağı çıkış düğümüne; R2 ise bu düğümü toprağa bağlar. Bileşen değerlerinize göre her direncin yanında Ω, kΩ veya MΩ seçin.

Yük yokken iki dirençten aynı akım geçer. Çıkış, R2 üzerindeki gerilimdir.

`Vout = Vin × R2 / (R1 + R2)`

Örneğin 5 V girişte R1 ve R2'nin her biri 10 kΩ ise çıkış **2,5 V** olur. R1 15 kΩ iken 5 V'tan 2 V elde etmek için R2'yi seçin. Gerekli alt direnç **10 kΩ** olur.

## Yük altında çıkış neden düşer

Çıkış ile toprak arasındaki dirençli yük RL, R2'ye paraleldir. Formülde R2 yerine `R2 × RL / (R2 + RL)` kullanın. Yukarıdaki iki 10 kΩ direnç için 10 kΩ yük eklemek alt kolun direncini 5 kΩ'a düşürür. Çıkış yaklaşık **1,667 V** olur ve kaynak yaklaşık 0,333 mA akım sağlar.

R2 hesaplanırken gereken alt kol direnci `R1 × Vout / (Vin − Vout)` olur. Bu değer RL'den küçük olmalıdır; aksi halde hiçbir sonlu pozitif R2 değeri hedefe ulaşamaz.

## Pratik direnç değerlerini seçme

Bu model ideal bir DC kaynak ve sabit dirençler varsayar. Bölücüyü sinyaller veya referanslar için kullanın. Değişken akım çeken bir cihaz gerilimi önemli ölçüde değiştirebilir. Donanımı bağlamadan önce direnç toleranslarını ve giriş sınırlarını kontrol edin.

Güç kaybını kontrol etmek için [Ohm yasasını](/tools/ohms-law-calculator/) kullanın veya [DC Devre Laboratuvarında](/tools/dc-circuit-lab/) ayrı gerilim düşümlerini inceleyin.
