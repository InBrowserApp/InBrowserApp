## LC devresini ayarlayın

Hesaplanacak büyüklüğü seçin ve bilinen iki değeri girin. Örneğin 10 µH bobin ve 100 pF kondansatör yaklaşık **5,033 MHz** frekansında rezonansa girer. Bu bobini **5 MHz** frekansına ayarlamak için kapasitansı seçip 5 MHz ve 10 µH girin. İdeal değer yaklaşık **101,32 pF** olur. Elinizdeki değerleri denemek için [kondansatör birleşimi hesaplayıcısını](../series-parallel-capacitor-calculator/) kullanın.

## LC rezonansı nasıl çalışır?

Enerji, bobinin manyetik alanı ile kondansatörün elektrik alanı arasında aktarılır. Rezonansta iki [reaktansın büyüklüğü](../reactance-calculator/) eşittir. İdeal seri LC devresinin empedansı rezonansta sıfır, ideal paralel LC devresinin empedansı ise sonsuzdur.

- Hertz cinsinden rezonans frekansı — `f = 1 / (2π√(LC))`
- Henry cinsinden endüktans — `L = 1 / ((2πf)²C)`
- Farad cinsinden kapasitans — `C = 1 / ((2πf)²L)`

Yalnızca bir bileşenin değerini ikiye katlamak frekansı √2'ye böler. İkisini de ikiye katlamak frekansı yarıya indirir.

## Bileşen toleransları frekansı ne kadar değiştirebilir?

Her bileşenin simetrik toleransını seçin veya değeri sabit tutmak için 0% olarak ayarlayın. 10 µH ±5% ve 100 pF ±10% için iki değer de en yüksek düzeydeyken en düşük frekans yaklaşık **4,683 MHz** olur. İkisi de en düşük düzeydeyken en yüksek frekans yaklaşık **5,443 MHz** olur.

Bunlar ideal modelin en kötü durum sınırlarıdır. Bir bileşen hesaplandığında aralık, hesaplanan yuvarlanmamış değeri kullanır. Parazitik kapasitans, bobin kayıpları ve yükleme ölçülen yanıtı değiştirebilir. Direnci ve bant genişliğini incelemek için [RLC Bode grafiğini](../rc-rlc-bode-plot/) kullanın.
