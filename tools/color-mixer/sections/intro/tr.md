## İki renk nasıl karıştırılır?

İki renk seçin veya HEX kodlarını yapıştırın. `#09F` ve `0099FF` aynı mavi tonu verir. İkinci rengin karışımdaki payını ayarlamak için kaydırıcıyı hareket ettirin. Hazır bir oranı denemek için renk örneklerinden birini seçin. Oran %0 olduğunda birinci rengi, %100 olduğunda ikinci rengi elde edersiniz.

Bir düğmenin arka planını açmak için markanızın rengini beyazla karıştırın. Daha koyu bir ton için siyahı deneyin. Sonucu kullanmadan önce metinle arka plan arasındaki kontrastı kontrol edin.

## Karıştırma yöntemi sonucu neden değiştirir?

**sRGB** yönteminde kırmızı, yeşil ve mavi kanalların kodlanmış değerlerinin ağırlıklı ortalaması alınır. `#FF0000` ve `#0000FF` eşit oranda karıştırıldığında yuvarlama sonucunda `#800080` elde edilir. Bu yöntem iki RGB kodunun orta noktasını bulmak için kullanışlıdır.

**Doğrusal sRGB** yönteminde her kanal önce ışık şiddetine dönüştürülür, ardından karışımın sonucu yeniden kodlanır. Siyah ve beyaz eşit oranda karıştırıldığında doğrusal sRGB ile `#BCBCBC`, sRGB ile `#808080` elde edilir. Başlangıç renkleri birbirinden çok farklı olduğunda aradaki fark daha belirgindir.

## Hangi değeri kopyalamalıyım?

HEX ve RGB, kanal başına 8 bite yuvarlanmış aynı düz rengi ifade eder. Yöntemi ve oranları daha sonra değiştirmek için CSS ifadesini kopyalayın. Örneğin `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` üç ölçü kırmızı ile bir ölçü maviyi karıştırır. CSS, kanalların kesirli değerlerini renk ekranda gösterilene kadar koruyabilir.

Bu araç ekrandaki opak renkleri karıştırır. Boya karışımlarında pigmentler ve aydınlatma sonucu etkilediğinden aynı oranlar kâğıt üzerinde farklı görünebilir.
