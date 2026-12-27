## Bir kanal ne kadar su taşıyabilir?

Bilinen su derinliğinde debiyi tahmin etmek için **Debiyi hesapla** seçeneğini kullanın. Hedef debiye karşılık gelen normal derinliği tahmin etmek için **Derinliği hesapla** seçeneğini kullanın. Derinliği tabandan su yüzeyine dikey olarak ölçün. Birimleri değiştirdiğinizde boyutlar ve debi dönüştürülür.

- Dikdörtgen bir drenaj kanalı için iç genişliği girin ve şev eğimini 0 yapın.
- Her 1 m yükselişte yanları yatay olarak 2 m uzanan yamuk bir hendek için 2 girin. Şevleri hariç tutarak düz tabanın genişliğini kullanın.
- Simetrik V biçimli bir kanal için taban genişliğini 0 yapın ve pozitif bir şev eğimi girin.

Boyuna taban eğimini yüzde olarak girin. 1.000 m boyunca 1 m düşüş %0,1 eğime karşılık gelir. Düşüşü ve yatay mesafeyi biliyorsanız [eğim hesaplayıcıyı](../slope-calculator/) kullanın. Manning n değerini mevcut kaplamaya ve durumuna göre seçin. Otlar ve birikintiler direnci artırır, bu yüzden daha yüksek n aynı derinlikte debiyi azaltır.

## Dikdörtgen drenaj kanalı örneği

Taban genişliği 2 m, derinlik 1 m ve duvarlar düşey olduğunda akış alanı 2 m² olur. Taban ve iki ıslak duvar 4 m ıslak çevre oluşturur. Serbest yüzey hesaba katılmaz. Hidrolik yarıçap böylece 0,5 m olur. Taban eğimi %0,1 ve n değeri 0,015 olduğunda ortalama hız yaklaşık 1,328 m/s ve debi 2,656 m³/s olur.

## Manning denklemi ve normal derinlik

Taban genişliği b, su derinliği y ve şev eğimi z için alan `A = y(b + zy)` ve ıslak çevre `P = b + 2y√(1 + z²)` olur. Hidrolik yarıçap `R = A/P` ile bulunur. Eğim S ondalık olarak ifade edildiğinde metrik denklemler `V = R^(2/3) × √S / n` ve `Q = AV` olur. Hesaplama için fit cinsinden ölçüler metreye dönüştürülür. Hesaplayıcı, hesaplanan debi hedefe ulaşana kadar y değerini değiştirerek normal derinliği bulur.

Bu tahminde enerji eğiminin taban eğimine eşit olduğu varsayılır. Geri su etkisi, dirsekler ve kesit değişiklikleri su seviyesini değiştirebilir. Derinliği kanal kenarının yüksekliğiyle karşılaştırırken hava payını ayrıca dikkate alın. Hızı bilinen dolu bir boru için [boru debisi hesaplayıcıyı](../pipe-flow-rate-calculator/) kullanın.
