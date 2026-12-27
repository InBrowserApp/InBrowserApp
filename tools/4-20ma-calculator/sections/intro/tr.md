## 4–20 mA proses değerine nasıl dönüştürülür?

Doğrusal bir vericide 4 mA ve 20 mA için yapılandırılan değerleri girin. Bildiğiniz büyüklüğü seçip okumasını girin. Diğer iki değer hemen güncellenir. İsteğe bağlı birim, okumayı ve beş kalibrasyon noktasını etiketler. Etiketi değiştirmek birimleri dönüştürmez.

Örneğin 4 mA’da −50 °C ve 20 mA’da 150 °C olarak ayarlanan bir sıcaklık vericisinde ölçülen 12 mA aralığın ortasındadır. Sıcaklık 50 °C’dir. Burada sıcaklık sıfırın altında olsa da 4 mA aralığın başlangıcını gösterir.

## Beklenen akım nasıl bulunur?

Akım aralığı 16 mA’dır. `A` ve `B` 4 ve 20 mA’daki değerler olduğunda, mA cinsinden akım için aralık kesri `f = (I − 4) / 16` olur. Proses değeri `A + f × (B − A)` olur. `x` okumasından geriye hesaplamak için `f = (x − A) / (B − A)` ve `I = 4 + 16 × f` kullanın.

Sıcaklık örneğinde 100 °C aralığın %75’idir, bu yüzden 16 mA beklenir. Azalan aralıklar da çalışır. 4 mA’da 10 bar ve 20 mA’da 0 bar için 8 mA, 7,5 bar verir.

## Verici veya PLC girişini kontrol etme

4, 8, 12, 16 ve 20 mA’daki beklenen okumaları ekran veya PLC ile karşılaştırmak için tabloyu kopyalayın. Bilinen bir direncin uçlarındaki gerilimi ölçüyorsanız önce [Ohm kanununu](/tr/tools/ohms-law-calculator/) kullanın. Örneğin 250 Ω üzerinde 3 V, 12 mA verir.

Yapılandırılmış aralık dışındaki değerler ekstrapole edilir. Bir cihaz çıkışı sınırlayabilir veya arıza sinyali verebilir. Bu okumaları yorumlamadan önce belgelerini kontrol edin. Bu hesaplama doğrusal sinyal varsayar. Hâlâ karekök alınması gereken fark basıncı sinyalinde basınç aralığı yüzdesi debi yüzdesi değildir. Diğer doğrusal sinyal aralıkları için [doğrusal enterpolasyon](/tr/tools/linear-interpolation-calculator/) kullanın.
