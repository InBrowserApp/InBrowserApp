## Metni ikiliye ve tekrar metne dönüştürün

İki alandan birine yazın. Metin, sıfır ve birlerle yazılan UTF-8 bayt dizisine dönüşür. Diğer yönde çözmek için ikili bir dize yapıştırın. Kesintisiz bir dize için **Boşlukları kaldır**, sekiz bitlik bloklar için **Baytları grupla** seçeneğini kullanın. Dönüşüm tarayıcınızda gerçekleşir.

Örneğin `Hi`, `01001000 01101001` olur. İlk bayt ondalık olarak 72, yani `H` için ASCII kodudur. İkincisi 105, yani `i` kodudur. Her baytın sekiz biti olması için baştaki sıfırları koruyun.

## Bir karakterde kaç bit vardır?

ASCII karakterlerinin her biri UTF-8’de bir bayt kullanır. Diğer Unicode karakterleri daha fazlasını gerektirebilir. Örneğin `é`, `11000011 10101001` olur ve `😀` dört bayt, yani 32 bit kaplar. Görünen bir simge birden fazla Unicode kod noktası da içerebilir.

Metindeki boşluk bir veridir ve `00100000` olur. İkili alandaki boşluklar, sekmeler ve satır sonları ayırıcıdır ve çözme sırasında göz ardı edilir. Metin düzenlendiğinde CRLF ve CR satır sonları LF olarak normalleştirilir.

## İkili bir dize neden çözülemez?

Bit sayısının sekizin katı olduğunu ve baytların geçerli UTF-8 oluşturduğunu kontrol edin. Örneğin `11111111` tam bir bayttır ancak UTF-8 metninde bulunamaz. Dönüştürücü bir seferde en fazla 65.536 bayt işler.

`72` gibi bir sayıyı iki tabanına dönüştürmek için [sayı tabanı dönüştürücüyü](/tr/tools/number-base-converter/) kullanın. Burada `72` metni iki karakterdir, dolayısıyla `00110111 00110010` üretir. Baytların daha kısa bir metin gösterimi için [Base64](/tr/tools/base64-encoder-decoder/) aracını deneyin.
