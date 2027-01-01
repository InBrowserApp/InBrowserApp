## Hava nüveli bobinin ölçüleri nasıl alınır?

Manyetik nüvesi olmayan, eşit aralıklarla tek kat sarılmış silindirik bir bobin kullanın. Ortalama çapı (**D**) bulmak için karşılıklı iki taraftaki tel kesitlerinin merkezleri arasındaki mesafeyi ölçün. Çapı 24,4 mm olan bir kalıba, yalıtım dahil çapı 1 mm olan teli sıkıca sararsanız ortalama çap **25,4 mm** olur. Sarım uzunluğu (**ℓ**), bağlantı uçları hariç sarımların eksen boyunca kapladığı mesafedir. Makaradaki telin uzunluğundan farklıdır.

İki boyut için ortak bir uzunluk birimi seçin. Mevcut bobinin endüktansını tahmin etmek için “Endüktans” seçeneğini işaretleyin ve tam sarımları sayın. Bobin tasarlamak için “Sarım sayısı” seçeneğini işaretleyip hedef endüktansı nH, µH veya mH cinsinden girin.

## Tek katlı bobinler için Wheeler formülü

Ortalama yarıçap `r = D / 2` ve sarım uzunluğu `ℓ` inç cinsinden verildiğinde mikrohenri cinsinden yaklaşık endüktans `L = r² × N² / (9r + 10ℓ)` formülüyle bulunur. Hesaplayıcı, metrik ölçüleri inç başına 25,4 mm üzerinden dönüştürür.

Çapı 1 inç, uzunluğu 1 inç olan 20 sarımlı bir bobin için `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)` işlemi yaklaşık **6,90 µH** verir. Çap ve uzunluk sabitken sarım sayısını iki katına çıkarmak tahmini endüktansı dört katına çıkarır.

## 10 µH için kaç sarım gerekir?

Aynı boyutlarla formülde N’yi yalnız bırakırsanız yaklaşık **24,08 sarım** elde edersiniz. Sarım uzunluğu sabitken 24 sarım yaklaşık 9,93 µH, 25 sarım ise yaklaşık 10,78 µH verir. Uzunluğu sabit tutmak için sarımlar arasındaki mesafeyi ayarlayın. Tel sığmıyorsa boyutları değiştirip yeniden hesaplayın. [AWG tel ölçüsü dönüştürücü](/tr/tools/awg-wire-size-converter/) çıplak tel çapını verir. Yalıtım için ek pay bırakın.

## Gerçek endüktans ne zaman ölçülmeli?

Sarım uzunluğu çapın 0,4 katından büyük olduğunda bu yaklaşım daha güvenilirdir. Çok az sarım, geniş sarım aralıkları, yakındaki metaller ve parazitik kapasitans sonucu değiştirebilir. Ferrit nüveler, çok katlı sarımlar ve düzlemsel spiraller için farklı modeller gerekir. Devreyi ayarlarken bitmiş bobini bir endüktans ölçerle kontrol edin ve ölçtüğünüz değeri [LC rezonans frekansı hesaplayıcısına](/tr/tools/lc-resonant-frequency-calculator/) girin.
