## Bir sütunu virgülle ayrılmış listeye dönüştürme

Excel veya Google E-Tablolar’dan ürün kodlarını içeren bir sütun yapıştırın. Girdi ayırıcısı olarak **Her satırda bir öğe**, çıktı ayırıcısı olarak **Virgül (,)** seçin. Üç ayrı satırdaki `0012`, `0085` ve `0012` kodları `0012,0085,0012` biçiminde tek bir listeye dönüşür. Öğelerin sırası, baştaki sıfırlar ve yinelenen değerler korunur.

Özgün metni değiştirmeden dönüştürme yönünü tersine çevirmek için **Ayırıcıların yerini değiştir** düğmesini kullanın. Öğeleri bir e-tabloda aynı satırdaki ayrı hücrelere yapıştırmak için çıktı ayırıcısı olarak **Sekme** seçin. Tüm tablonun satırlarıyla sütunlarının yerini değiştirmek için [CSV’de Satırları Sütunlara Çevirme](/tr/tools/csv-transposer/) aracını kullanın.

## Adların içinde virgül varsa listeyi nasıl ayırırım?

Girdi ayırıcısı olarak **Virgül (,)**, çıktı ayırıcısı olarak **Her satırda bir öğe** seçin. `"Lee, Sam",Robin` listesi iki satıra ayrılır. İlk satırda `Lee, Sam`, ikinci satırda `Robin` yer alır. Açılış tırnağını alanın en başına koyun. Tırnak içindeki bir değerde çift tırnak işareti kullanmak için işareti `"Size ""M"""` örneğindeki gibi iki kez yazın.

**Her satırda bir öğe** seçeneğiyle her satır düz metin olarak okunur. Diğer ayırıcılarda araç, tırnak içindeki alanları tanır ve satırları sırayla birleştirir. Tırnak içindeki bir öğe birden fazla satıra yayılıyorsa onu tek alanda tutmak için çıktı ayırıcısı olarak virgül veya sekme gibi bir karakter seçin.

## Boş öğeleri koruma veya kaldırma

Araç varsayılan olarak her öğenin başındaki ve sonundaki boşlukları kırpar ve boş öğeleri atlar. `A,,C` listesindeki boş öğeyi korumak için **Boş öğeleri atla** seçeneğini kapatın. Girintileri de korumak istiyorsanız **Öğelerin başındaki ve sonundaki boşlukları kırp** seçeneğini de kapatın. Satırları sıralamak veya yinelenen satırları kaldırmak için [Metin Satırı Sıralayıcı](/tr/tools/text-line-sorter/) aracını kullanın.

Güvenmediğiniz bir kaynaktan e-tabloya metin yapıştırırken hücreleri düz metin olarak biçimlendirin. Bazı e-tablo uygulamaları `=` ile başlayan değerleri formül olarak yorumlar.
