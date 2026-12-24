## JSON dosyalarını sırayla birleştirin

İki veya daha fazla UTF-8 JSON dosyası seçin. Her dosya eksiksiz bir JSON değeri içermelidir. Sıralamayı belirlemek için dosyaları yukarı veya aşağı taşıyın ya da `part2.json` dosyasını `part10.json` önüne koymak için ada göre sıralayın. Önizlemeyi kontrol edip sonucu kopyalayın veya `merged.json` dosyasını indirin. İşlem tarayıcınızda kalır.

## Dizileri ve iç içe nesneleri birleştirin

Bir API yanıtının ayrı sayfaları için `[1, 2]` ile `[2, 3]` birleşimi `[1, 2, 2, 3]` verir. Sıra ve tekrarlar korunur. Nesnelerin içindeki diziler de aynı kurala uyar.

Yapılandırma dosyalarında nesneler anahtar anahtar birleştirilir. `{"ui":{"theme":"light","size":12}}` ile `{"ui":{"theme":"dark"}}` birleştirildiğinde `size` 12 olarak kalır ve `theme` değeri `"dark"` olur. Eşleşen değerler iki dizi veya iki nesne değilse sonraki değer geçerlidir. Buna, anahtarı silmek yerine önceki değerin yerini alan `null` da dahildir. İndirmeden önce değiştirme sayısını kontrol edin.

## Her belgeyi ayrı tutun

Dizeler, sayılar ve karma türler dahil her kök değeri korumak için **dosya başına bir dizi öğesi** seçin. Örneğin `[1, 2]` ve `[3]`, `[[1, 2], [3]]` olur. Büyük sayısal kimliklerin basamakları korunur.

Her satırda bir JSON değeri içeren dosyalar için önce [JSON ve JSONL dönüştürücüyü](/tr/tools/json-jsonl-converter/) kullanın. İki sürüm arasındaki değişiklikleri incelemek için [JSON karşılaştırma aracını](/tr/tools/json-diff-path/) kullanın.
