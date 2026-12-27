## JSON dizisini HTML tablosuna dönüştürün

Bir nesne dizisi yapıştırın veya UTF-8 kodlu bir JSON dosyası açın. Her nesne bir satıra, her alan da bir sütun başlığına dönüşür. API yanıtı listeyi `data` gibi bir alanın içinde tutuyorsa yalnızca diziyi bulup kopyalamak için [JSON biçimlendiriciyi](../json-formatter/) kullanın.

Örneğin `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` iki satır ve üç sütun oluşturur. Maya'nın puanı `0` olarak kalır. Leo'nun eksik puanı için hücre boş kalır. Açıkça belirtilen `null` metin olarak görünür. Uzun sayısal kimliklerin tüm basamakları korunur.

## İç içe alanlar nasıl sütuna dönüşür?

Genişletme açıkken `{"contact":{"city":"Oslo"}}`, `contact.city` adlı bir sütun oluşturur. İki yolu ayırt etmek için alan adındaki gerçek noktanın önüne ters eğik çizgi eklenir. Her iç içe nesneyi sıkıştırılmış JSON olarak tutmak için genişletmeyi kapatın. Diziler her zaman tek hücrede kalır.

## Tabloyu kopyalayın veya sayfayı indirin

Önizlemeyi kontrol edin, ardından `<table>` parçasını bir raporun veya blog yazısının HTML kaynağına kopyalayın. Ekran okuyucuların sütun başlıklarını veri hücreleriyle ilişkilendirebilmesi için başlıklarda `<th scope="col">` kullanılır. Dönüştürücü `A&B` değerini `A&amp;B` olarak yazar, etiketleri metin olarak ele alır ve satır sonlarını `<br>` öğesine dönüştürür. Görünümü sitenizin CSS kuralları belirler.

Bağımsız HTML dosyasını doğrudan tarayıcıda açmak için indirin. README için [JSON'dan Markdown tablosuna](../json-to-markdown-table-converter/) aracını kullanın. Elektronik tablo hücreleri için [CSV'den HTML tablosuna](../csv-to-html-table-converter/) aracını kullanın.

Dönüştürme yerel olarak yapılır. Sınırlar 64 KiB UTF-8 girdisi, 50 sütun ve boş hücreler dahil 2.000 veri hücresidir.
