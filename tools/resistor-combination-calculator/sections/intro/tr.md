## Standart dirençlerle 250 Ω nasıl elde edilir?

Bir devrede 250 Ω gerektiğini ve elinizde E24 direnç seti olduğunu varsayın. `250` girin, Ω ve E24 seçin. En yakın tek direnç **240 Ω** değerindedir; bu, hedeften %4 düşüktür. İki standart dirençle her iki bağlantıda da 250 Ω elde edilebilir.

- **Seri:** 120 Ω ve 130 Ω dirençleri uç uca bağlayın. Dirençlerinin toplamı 250 Ω eder.
- **Paralel:** 300 Ω ve 1,5 kΩ dirençleri aynı iki noktaya bağlayın. Dirençleri çarpıp toplamlarına bölün: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Hesaplayıcı her bağlantı için en küçük mutlak farkı bulur. Aynı değerde iki direnç kullanılabilir. Birden fazla çift eşitse değerleri arasındaki fark daha küçük olan seçilir. Akımları ve gerilim düşümlerini [DC devre laboratuvarında](/tr/tools/dc-circuit-lab/) kontrol edebilirsiniz.

## Hangi direnç serisini seçmeliyim?

Elinizdeki parçalara uygun seriyi seçin. E6, E12, E24 ve E96 serileri her on katlık aralıkta sırasıyla 6, 12, 24 ve 96 tercih edilen değer içerir. Örneğin E12, 4,7 Ω, 47 Ω ve 470 Ω değerlerini içerir. Arama 1 Ω ile 10 MΩ arasındaki standart nominal değerleri kullanır. Bir bileşeni [renk kodundan](/tr/tools/resistor-color-code-calculator/) veya [SMD işaretinden](/tr/tools/smd-resistor-code-calculator/) tanımlayabilirsiniz.

## Yüzde hata ne anlama gelir?

Eşdeğer dirençten hedefi çıkarın, hedefe bölün ve 100 ile çarpın. Negatif hata sonucun hedeften düşük, pozitif hata ise yüksek olduğunu gösterir.

%0 hata, işaretli nominal değerler için tam eşleşme demektir. Gerçek direnç üretim toleransı ve sıcaklıkla değişir. Parçaları seçmeden önce gerekli toleransı ve her dirençte harcanan gücü kontrol edin.
