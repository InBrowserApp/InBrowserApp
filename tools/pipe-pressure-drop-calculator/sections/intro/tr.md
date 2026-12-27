## Bir boruda ne kadar basınç kaybolur?

Bilinen hacimsel debiyi, gerçek iç çapı ve düz uzunluğu girin. Mutlak pürüzlülüğü uzunluk birimiyle kullanın. Nominal boru ölçüsü iç çaptan farklı olabilir; korozyon veya birikintiler eski boruyu daha pürüzlü yapabilir. Hidrolik olarak pürüzsüz duvar için sıfır girin.

Örneğin 20 °C'de 60 L/dak suyun, iç çapı 25 mm ve pürüzlülüğü 0,0015 mm olan 10 m borudan geçişinde ortalama hız yaklaşık 2,04 m/s'dir. Basınç kaybı **17,43 kPa**, su yüksekliği karşılığı **1,78 m**'dir. Aynı debide uzunluğu iki katına çıkarmak kaybı iki katına çıkarır.

## Darcy–Weisbach denklemi

Hız v için debiyi kesit alanına bölün. Paskal cinsinden basınç kaybı `Δp = f × (L/D) × ρv²/2` olur; uzunluk L ve çap D metre, yoğunluk ρ kg/m³ ve hız m/s cinsindendir. Akan sıvının metre cinsinden yük kaybı için ρ'ya ve 9,80665 m/s²'ye bölün.

[Reynolds sayısı](/tr/tools/reynolds-number-calculator/) `Re = ρvD/μ`'dür. Dinamik viskozite μ değerini mPa·s'den Pa·s'ye 1.000'e bölerek çevirin. Su örneği 998,2 kg/m³ ve 1,002 mPa·s kullanır. Diğer sıvı veya sıcaklıklarda iki özelliği de değiştirin.

- 2.300 altında Darcy sürtünme katsayısı `64/Re`'dir.
- 2.300 ile 4.000 dahil arasında bozuntular rejimi değiştirebilir; hesaplayıcı kayıp tahmini vermez.
- 4.000 üzerinde hesaplayıcı Colebrook denklemini Re ve pürüzlülük/çap oranıyla çözer. Darcy katsayısı Fanning katsayısının dört katıdır.

## Dirsekler veya yükseklik değişimleri dahil mi?

Tahmin, sabit çaplı dolu dairesel boruda Newton tipi sıvının kararlı ve tam gelişmiş akışını kapsar. Hesaplayıcı bağıl pürüzlülüğü %5 ile sınırlar. Vana ve bağlantı kayıplarını ayrıca ekleyin. Yüksekliği [hidrostatik basınç hesaplayıcıyla](/tr/tools/hydrostatic-pressure-calculator/) hesaba katın. Debi yerine hızı biliyorsanız [boru debisi hesaplayıcıyı](/tr/tools/pipe-flow-rate-calculator/) kullanın.
