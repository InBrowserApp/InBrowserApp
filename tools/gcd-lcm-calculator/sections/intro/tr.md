## Birden fazla sayının EBOB ve EKOK’u nasıl bulunur?

En az iki tam sayı girin veya bir e-tablodan kopyaladığınız sütunu yapıştırın. Boşluk, virgül ve satır sonu sayıları birbirinden ayırır. Bu yüzden bin iki yüz sayısını `1200` olarak yazın. Siz yazdıkça iki sonuç da güncellenir. Her yeni sayının sonuçları nasıl etkilediğini görmek için **İşlem adımları** bölümünü açın.

Örneğin `12, 18, 24` girin. Bu sayıların en büyük ortak böleni (EBOB) **6**, en küçük ortak katı (EKOK) ise **72** olur. EBOB için OBEB, EKOK için OKEK kısaltmaları da kullanılır. İngilizce kaynaklarda GCD, GCF ve HCF kısaltmaları EBOB’u, LCM ise EKOK’u ifade eder.

## Ne zaman EBOB, ne zaman EKOK kullanılır?

**Eşit gruplar oluşturmak.** Elinizde 12 kalem, 18 çıkartma ve 24 kart var. Tüm malzemeleri kullanarak aynı içeriğe sahip en fazla 6 paket hazırlayabilirsiniz. Her pakete 2 kalem, 3 çıkartma ve 4 kart girer. EBOB, bu üç sayıyı da kalansız bölen en büyük sayıdır.

**Bir sonraki ortak zamanı bulmak.** Üç otobüs aynı anda hareket ediyor. Birincisi 12, ikincisi 18, üçüncüsü 24 dakikada bir kalkıyor. Üç otobüsün yeniden aynı anda kalkması için 72 dakika geçmesi gerekir. Pozitif tam sayıların EKOK’u, hepsinin ortak katı olan en küçük pozitif sayıdır. `1/12`, `1/18` ve `1/24` gibi kesirlerin en küçük ortak paydasını bulmak için de paydaların EKOK’unu alabilirsiniz. [Kesir Hesaplayıcı](/tr/tools/fraction-calculator/) ile bir seferde iki kesri toplayabilirsiniz. Önce ilk iki kesri toplayın, sonra üçüncüyü bu toplama ekleyin. Gerekirse sonucu sadeleştirin.

## Hesaplama nasıl yapılır?

Öklid algoritması, EBOB’u bulmak için bölme işlemlerinin kalanlarını kullanır. 18 ve 12 için önce `18 = 1 × 12 + 6`, ardından `12 = 2 × 6 + 0` elde ederiz. Sıfırdan farklı son kalan 6’dır. EKOK’u bulmak için sayılardan birini 6’ya bölüp diğer sayıyla çarparız. Sonuç `12 ÷ 6 × 18 = 36` olur.

Sıradaki sayıyı eklediğimizde iki hesabı ayrı ayrı sürdürürüz. 6 ve 24’ün EBOB’u yine 6’dır. EKOK hesabında ise **36** ve **24** sayılarını kullanırız. Bu iki sayının EBOB’u 12 olduğundan `36 ÷ 12 × 24 = 72` sonucuna ulaşırız.

## Negatif sayı veya sıfır girersem ne olur?

Hesaplamada sayıların mutlak değerleri kullanılır. Bu nedenle `-12, 18` için EBOB 6, EKOK 36 olur. Sayılardan biri bile sıfırsa EKOK sıfırdır. 0 ve 18’in EBOB’u 18’dir. Tüm sayılar sıfırsa bu araç her iki sonucu da 0 kabul eder. Tam sayılarla yapılan işlemler büyük sayılarda bile kesin sonuç verir. Sonucu kopyaladığınızda tüm basamaklar korunur.
