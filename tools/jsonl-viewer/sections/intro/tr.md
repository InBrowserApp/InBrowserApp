## JSONL ve NDJSON nedir?

JSON Lines (JSONL) ve satır sonuyla ayrılmış JSON (NDJSON) biçimlerinde her satırda bir tam JSON değeri bulunur. Uygulamalar genellikle her günlük kaydı, olay veya dışa aktarılan satır için bir nesne yazar. Diziler, dizeler, sayılar, mantıksal değerler ve `null` da geçerlidir. Satırlar birbirinden bağımsızdır, böylece programlar kayıtları geldikçe okuyabilir veya dosyanın sonuna ekleyebilir. Bu nedenle biçim, yapılandırılmış günlüklerde, olay akışlarında, veritabanı dışa aktarımlarında ve makine öğrenimi veri kümelerinde yaygındır.

## JSONL dosyası nasıl açılır ve içinde nasıl arama yapılır?

Yerel bir `.jsonl`, `.ndjson`, `.log` veya düz metin dosyasını açın, buraya sürükleyip bırakın ya da içeriğini kaynak alanına yapıştırın. Görüntüleyici, veri hazır olduğunda her satırı denetler. Biçimlendirilmiş JSON'u görmek veya özgün metni kopyalamak için bir kaydı seçin. Arama, kaynak metindeki alan adlarını ve değerleri yazıldığı hâliyle tarar ve büyük-küçük harf ayrımı yapmaz. Arama yaptığınızda veya sayfa değiştirdiğinizde özgün satır numaraları korunur.

Dosyalar ve yapıştırılan metin tarayıcınızda yerel olarak işlenir.

## Hatalı NDJSON satırları nasıl bulunur ve düzeltilir?

Hatalı satırları bir arada görmek için **Yalnızca hatalar** seçeneğini kullanın. Ayrıştırıcının hata iletisini ve özgün metni görmek için ilgili satırı genişletin. Satır numarasını kullanarak metin düzenleyicinizde aynı konuma gidebilirsiniz. Sorunu araştırırken geçerli kayıtları da incelemeye devam edebilirsiniz.

Yaygın sorunlar arasında yarım kalmış kayıtlar, tırnak içine alınmamış anahtarlar, sonda fazladan virgül veya bir kaydın birkaç satıra bölünmesi bulunur. UTF-8 kodlaması kullanın ve her satıra bir değer yazın. Hem LF hem de Windows'un CRLF satır sonları desteklenir. Boş satırlar hata olarak gösterilir ve dosya bir satır sonuyla bitebilir. Araç her satırın JSON söz dizimini doğrular. Kayıtlar farklı alanlar içerebilir ve bir JSON Schema tanımına uymaları gerekmez.

## JSON Biçimlendirici ne zaman kullanılır?

Okunabilir biçimde girintilenmiş bir API yanıtı veya birden çok nesne içeren bir dizi gibi tek bir JSON belgesi için [JSON Biçimlendirici](../json-formatter/) aracını kullanın. Dosyanın her satırı ayrı bir kayıt içeriyorsa ve satırları ayıran virgüller ya da tüm kayıtları kapsayan bir dizi yoksa bu görüntüleyiciyi kullanın.
