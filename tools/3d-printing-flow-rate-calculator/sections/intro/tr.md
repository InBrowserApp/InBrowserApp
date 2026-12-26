## Saniyede ne kadar plastik çıkar?

Dilimleyicideki çizgi genişliğini kullanın. Bu değer nozul çapından farklı olabilir. Katman yüksekliğini ve çizgi basılırken kullanılan hızı mm/s cinsinden girin. Malzeme çıkışı olmayan hareketleri hesaba katmayın. Hacimsel akış, saniyede çıkan erimiş plastik hacmini mm³/s olarak gösterir. Ekstrüzyon çarpanı %100 olduğunda dilimleyici nominal hacmi kullanır. Yüzdeyi değiştirmek çıkan miktarı değiştirir.

Dikdörtgen kesitte genişliği yükseklikle, sonra kesit alanını hızla çarpın. 0,45 mm genişlik, 0,2 mm yükseklik ve 100 mm/s hız için alan 0,09 mm², gereken akış 9 mm³/s olur.

## Hotend için hız sınırını bulma

Ölçtüğünüz akış sınırını kesit alanına bölün. Aynı ölçülerde 12 mm³/s sınırı yaklaşık 133,33 mm/s verir. Dikdörtgen modelde yalnızca katman yüksekliğini iki katına çıkarırsanız hız yarıya iner. Daha geniş dolgu çizgilerini ve daha kalın ilk katmanları ayrı ayrı kontrol edin.

Sınır örnek olarak verilmiştir. Kullanacağınız nozul, filament ve sıcaklıkla test yapın ve düzenli akış için pay bırakın. İvmelenme, soğutma ve kısa yollar gerçek hızı düşürebilir. Dilimlenmiş yolları [G-code Görüntüleyici](../gcode-viewer/) ile, makarada kalan miktarı [Kalan Filament Hesaplayıcı](../remaining-filament-calculator/) ile kontrol edin.

## Yuvarlak uçlar ne zaman seçilmeli?

Bazı dilimleyiciler önceki katmana bastırılan çizginin kesitini iki yanında birer yarım daire bulunan bir dikdörtgen olarak modeller. Genişlik w ve yükseklik h ise alan `(w − h) × h + π × h² / 4` olur. Örnekte yaklaşık 8,14 mm³/s elde edilir. Dilimleyicinize uygun modeli seçin. Köprü baskısında havada asılı kalan telin kesiti farklıdır.
