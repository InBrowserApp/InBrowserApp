## LM317 çıkış gerilimini hangi dirençler belirler?

LM317, OUT ve ADJ uçları arasındaki gerilimi yaklaşık 1,25 V’ta tutar. R1 direncini OUT ile ADJ arasına, R2 direncini ise ADJ ile toprak arasına bağlayın. R1 üzerinden `1.25 / R1` amper geçer. Ayar ucundan gelen küçük bir akım R2 üzerinden geçen akıma eklenir. R2 büyüdükçe bu akımın oluşturduğu ek gerilim daha belirgin olur.

- Bir direnç çiftini kontrol etmek için `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)` formülünü kullanın.
- Hedef gerilime göre R2 değerini seçmek için `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)` formülünü kullanın.

Formüllerde ohm ve amper kullanın. Hesaplama aracı akımı mikroamper cinsinden alır. Örneğin 50 µA, 0,00005 A değerine eşittir. Hedef 1,25 V ise R2 sıfırdır ve ADJ doğrudan toprağa bağlanır.

## 5 V hedefine ne kadar yaklaşabilirsiniz?

R1 değeri 240 Ω ve tipik ayar akımı 50 µA olduğunda 5 V çıkış için yaklaşık **713,15 Ω** gerekir. En yakın E24 değeri olan 680 Ω ile çıkış **4,82567 V** olur. İki değer eşit uzaklıktaysa araç küçük olan direnci seçer. Hedefe daha fazla yaklaşmak için [direnç kombinasyonu hesaplayıcısını](../resistor-combination-calculator/) deneyin ve bulduğunuz çifti burada kontrol edin.

R2 değeri 720 Ω iken 0 µA girerseniz basitleştirilmiş formül 5 V verir. Aynı dirençlerle 50 µA için çıkış **5,036 V** olur. Bunlar nominal değerlerdir. Referans gerilimi, ayar akımı ve direnç toleransları ölçülen çıkışı etkiler.

## Ölçülen çıkış gerilimi neden farklı olabilir?

[TI LM317 veri sayfasına](https://www.ti.com/lit/ds/symlink/lm317.pdf) göre giriş ile çıkış arasındaki gerilim farkı 40 V olduğunda gereken minimum yük akımı 10 mA değerine ulaşabilir. R1 değeri 240 Ω ise R1 üzerinden yalnızca yaklaşık 5,21 mA geçer. Ek yük yetersizse çıkış gerilimi tahminin üzerine çıkabilir.

Regülasyon için giriş geriliminin çıkıştan 3 V kadar yüksek olması gerekebilir. Kullanacağınız bileşenin giriş ile çıkış arasındaki gerilim farkı, yük akımı ve güç sınırlarını kontrol edin. Regülatörün ısı olarak yaydığı güç yaklaşık olarak gerilim düşümü ile yük akımının çarpımına eşittir. Jonksiyon sıcaklığını tahmin etmek için [soğutucu hesaplayıcısını](../heat-sink-calculator/) kullanın.
