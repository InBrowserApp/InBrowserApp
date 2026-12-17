## Bir notanın frekansını bulun

Bir nota adı, hertz cinsinden frekans veya MIDI nota numarası girin. Diğer iki alan siz yazarken güncellenir. A ile G arasındaki harfleri ve ardından oktav numarasını kullanın. Piyanodaki siyah bir tuş için diyez veya bemol girebilirsiniz. Örneğin eşit aralık düzeninde `F#4` ve `Gb4` aynı perdeye sahiptir.

A4 440 Hz olarak ayarlandığında orta do, yaklaşık 261,626 Hz frekansındaki `C4`, yani MIDI nota 60’tır. Bazı müzik yazılımları orta doyu C3 veya C5 olarak adlandırır. Programlar arasında aynı tuşu karşılaştırmak için MIDI 60 numarasını kullanın.

## Cent cinsinden fark ne anlama gelir?

A4 440 Hz iken 445 Hz girin. En yakın nota A4’tür ve girilen frekans yaklaşık 19,56 cent daha yüksektir. Negatif değer, girdinin notadan daha düşük olduğunu gösterir. Bir yarım ses 100 centtir.

A4 referansını enstrümanınıza veya oturumunuza uygun olarak 400 ile 480 Hz arasında ayarlayın. Son düzenlediğiniz değer sabit kalırken diğerleri ayarlanır. Mikrofonla ses ölçmek için [kromatik akort aletini](/tr/tools/chromatic-tuner/) kullanın.

## MIDI numaraları hertz değerine nasıl dönüştürülür?

On iki sesli eşit aralık düzeninde 12 yarım ses yükselmek frekansı ikiye katlar. MIDI numarası n için hertz cinsinden frekans `A4 × 2^((n − 69) / 12)` formülüyle bulunur; A4 referans frekansıdır. MIDI 69 A4, MIDI 81 ise A5’tir.

Bir f frekansı için ters hesaplama `69 + 12 × log₂(f / A4)` şeklindedir. En yakın tam sayı notayı verir. Yarım sesin kalan kesri 100 ile çarpıldığında cent cinsinden işaretli fark elde edilir. Bu hesaplayıcı, en yakın MIDI numarası 0 ile 127 arasında olan, C−1 ile G9 arasındaki perdeleri kabul eder.
