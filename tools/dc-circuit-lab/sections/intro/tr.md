## DC devresinde akım, gerilim düşümü ve güç hesaplama

**Seri**, **Paralel** veya **Seri-paralel** bağlantıyı seçin, ardından kaynak gerilimini ve `R1`, `R2`, `R3` değerlerini belirleyin. Her direnç için `Ω`, `kΩ` veya `MΩ` birimini seçin. Devre şeması ve ölçümler siz değerleri düzenledikçe güncellenir. Bağlantı türünü değiştirdiğinizde değerler korunur. Böylece aynı bileşenleri farklı biçimlerde bağlamanın etkisini görebilirsiniz.

Sonuçlarda kaynağın gördüğü eşdeğer direnç, toplam akım ve dirençlerin harcadığı toplam güç gösterilir. Tabloda her direncin gerilim düşümünü, akımını ve gücünü görebilirsiniz. Hesaplamada ideal bir DC gerilim kaynağı ve sabit değerli dirençler kullanılır.

## Seri-paralel devreyi deneyin

İlk örnekte `R1 = 100 Ω`, birbirine paralel bağlı `R2 = 200 Ω` ve `R3 = 300 Ω` dirençlerine seri bağlanır. Paralel kolun eşdeğer direnci `120 Ω`, toplam direnç ise `220 Ω` olur. `9 V` kaynak geriliminde toplam akım yaklaşık `40.91 mA` olur. `R1` üzerindeki gerilim düşümü yaklaşık `4.09 V`, paralel kolların her birindeki gerilim düşümü ise `4.91 V` olur. Aynı bileşenlerle **Seri** bağlantıya geçin. Toplam direnç `600 Ω` değerine çıkar, akım `15 mA` değerine düşer.

## Bağlantı türü sonucu nasıl değiştirir?

- **Seri** bağlantıda dirençler toplanır ve her dirençten aynı akım geçer. Direnç değeri büyüdükçe gerilim düşümü artar.
- **Paralel** bağlantıda tüm dirençlerin uçları arasındaki gerilim aynıdır. Kollardan geçen akımların toplamı, toplam akımı verir. Eşdeğer direncin tersi, kollardaki dirençlerin terslerinin toplamına eşittir.
- **Seri-paralel** bağlantıda önce paralel direnç çiftinin eşdeğerini bulun, ardından seri direncin değerini ekleyin.

Her bileşendeki gerilimi ve akımı Ohm yasasıyla (`V = I × R`) kontrol edin. Güç `P = V × I` bağıntısıyla bulunur. Kaynak gerilimi negatif olduğunda akım ve gerilim düşümü, şemadaki referans yönlerine göre işaret değiştirir. Dirençlerin harcadığı güç pozitif kalır.
