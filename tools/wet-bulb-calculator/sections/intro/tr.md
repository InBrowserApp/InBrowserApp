## Buharlaşma havayı ne kadar soğutabilir?

Normal hava sıcaklığı **kuru termometre sıcaklığıdır**. Su, doymamış havaya buharlaşırken ısı alır. Termodinamik yaş termometre sıcaklığı, hava çevresiyle ısı alışverişi yapmadan doygunluğa ulaşırsa soğumanın duracağı sıcaklığı tahmin eder.

**30 °C, %50 bağıl nem ve 1013,25 hPa** koşullarında yaş termometre sıcaklığı yaklaşık **22,0 °C (71,6 °F)** olur. 8,0 °C fark, yaş termometre alçalmasıdır ve doğrudan evaporatif soğutmanın ideal sınırını gösterir. Gerçek soğutucularda düşüş genellikle daha azdır. %100 bağıl nemde sıcaklıklar eşittir.

## Hangi basıncı girmeliyim?

Ölçüm yerindeki istasyon basıncını kullanın. Hava durumu uygulamaları sıkça deniz seviyesine düzeltilmiş basıncı gösterir; bu değer yüksek yerlerde fazla olabilir. Bir milibar bir hektopaskala (hPa) eşittir. Kilopaskalı hPa'ya çevirmek için 10 ile çarpın. Aynı 30 °C ve %50 nemde basıncı 850 hPa yapmak tahmini yaklaşık 21,6 °C'ye düşürür.

## Hesaplama nasıl çalışır?

Hesaplayıcı ASHRAE psikrometrik denklemlerini kullanır. Kesir olarak bağıl nem ile doygun buhar basıncının çarpımı buhar basıncı `e` değerini verir. Toplam basınç `P` aynı birimdeyken nem oranı `W = 0.621945 × e / (P − e)` olup bir kilogram kuru hava başına kilogram su buharı cinsindendir. Ekranda gram/kilogram kullanılır.

`T` sıcaklığı °C cinsinden olduğunda nemli hava entalpisi `1.006T + W(2501 + 1.86T)` kJ/kg kuru havadır. Çözücü, doygunluk enerji dengesi girilen nem oranıyla eşleşene kadar sıcaklık aralığını daraltır. Donma altında ıslak yüzey için buz kullanır. Sıvı su içeren bir fitil donma noktasına yakın farklı sonuç verebilir. Donma noktasına yakın hem buz hem su çözüm verirse hesaplayıcı sıvı su sonucunu kullanır.

## Yaş termometre, çiy noktası ve ısı stresi

[Çiy noktası](/tr/tools/dew-point-calculator/), nem eklenmeden soğutulan havanın doygunluğa ulaştığı sıcaklıktır. [Isı indeksi](/tr/tools/heat-index-calculator/), nemli havanın gölgede nasıl hissedildiğini tahmin eder. WBGT ile ısı stresini değerlendirmek, ışınım ısısı dahil ek ölçümler gerektirir. Bu hesap güvenli maruz kalma süresini belirleyemez.
