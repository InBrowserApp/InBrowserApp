## Dikdörtgen kesitli bir kiriş nasıl yerleştirilmeli?

Genişliği 50 mm ve yüksekliği 100 mm olan dolu bir dikdörtgenin alanı 5.000 mm²'dir. Yatay eksene göre alan atalet momenti yaklaşık 4.166.667 mm⁴'tür. Yan çevrildiğinde alan aynı kalır, ancak yatay eksene göre değer yaklaşık 1.041.667 mm⁴'e düşer. Aynı malzemeyle dik duran kirişin bu eksene göre eğilme rijitliği dört katına çıkar.

Bir en kesit seçin ve **dış boyutlarını** aynı birimle girin. Boru için bir duvarın et kalınlığını girin. I kiriş için başlığın tam genişliğini ve iki başlık dahil toplam yüksekliği kullanın. Çizim, ağırlık merkezinden geçen yatay x eksenini ve düşey y eksenini gösterir.

## Ix ve Iy nasıl hesaplanır?

Alan atalet momenti, alanın her küçük parçasını eksene uzaklığının karesiyle ağırlıklandırır. Eksenden uzak malzemenin katkısı daha büyüktür. I kirişlerin geniş başlıkları olmasının nedeni budur. Sonucun birimi uzunluğun dördüncü kuvvetidir. Kütlesel atalet momenti ise açısal ivmeye karşı direnci açıklar ve kütle bilgisi gerektirir.

- Genişliği b ve yüksekliği h olan bir dikdörtgen için `Ix = b h³ / 12` ve `Iy = h b³ / 12` olur.
- Çapı D olan dolu bir daire için `Ix = Iy = π D⁴ / 64` olur.
- Boru için merkezdeki boşluğu dış şekilden çıkarın. Boşluğun boyutlarını bulmak için her dış boyuttan et kalınlığının iki katını çıkarın.
- Simetrik bir I kesit için iki yan boşluğu çevreleyen dikdörtgenden çıkarın ve bunların y eksenine uzaklıklarını hesaba katın.

## Kesit modülü neyi gösterir?

Alan atalet momentini en dış life olan uzaklığa bölün. Bu simetrik kesitler için `Sx = 2 Ix / h` ve `Sy = 2 Iy / b` olur. Dairede her iki boyut için çapı kullanın. Tek bir asal eksen etrafında basit elastik eğilmede en büyük eğilme gerilmesinin mutlak değeri `|M| / S` olur. N·mm cinsinden bir momentin mm³ cinsinden kesit modülüne bölünmesi N/mm² verir ve bu MPa'ya eşittir.

Eğilme momentlerini hesaplamadan önce mesnet kuvvetlerini bulmak için [kiriş mesnet tepkisi hesaplayıcısını](../beam-reaction-calculator/) kullanın. Gerçek haddelenmiş kesitlerde köşe ve birleşim yuvarlatma yarıçaplarını üretici tablolarından kontrol edin. Yalnızca geometri güvenli bir yük belirlemek için yeterli değildir.
