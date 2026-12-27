## CSV, JSON Lines biçimine nasıl dönüştürülür?

Bir hesap tablosu aralığı yapıştırın veya UTF-8 kodlamalı bir CSV ya da TSV dosyası açın. Algılanan ayırıcıyı önizlemede kontrol edin. Varsayılan olarak ilk satır JSON anahtarlarını sağlar. Her başlığın benzersiz ve boş olmadığından emin olun. Dosya verilerle başlıyorsa `column1` ve `column2` gibi anahtarlar oluşturmak için ilk satır seçeneğini kapatın.

Her veri kaydı ayrı bir JSON nesnesine dönüşür. Boş satırlar atlanır, boş hücreler ise boş dize olarak kalır. Ayırıcı veya satır sonu içeren alanları tırnak içine alın. Tırnak içindeki bir alandaki satır sonu `\n` gibi bir kaçış dizisine dönüşür; böylece nesne tek satırda kalır. Dönüştürme tarayıcınızda yerel olarak yapılır.

## Ürün kodu örneği

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Değer algılama açıkken miktarlar sayıya dönüşür. Baştaki sıfır, her ürün kodunun metin olarak kalmasını sağlar.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Hesap numaraları ve diğer kimlikler için algılamayı kapalı tutun. Varsayılan olarak her değer bir dizedir. Algılama, tırnak içindeki CSV alanlarında bile JSON sayılarını ve küçük harfli `true`, `false` ve `null` sabitlerini tanır. Dönüştürücü sayıları doğrudan yazar, ancak bazı okuyucular büyük tam sayıları yuvarlar. Tarihler, ondalık virgüller ve çevresinde boşluk olan değerler metin olarak kalır.

## JSONL veya NDJSON ne zaman kullanılır?

[JSON Lines](https://jsonlines.org/) ve NDJSON, kayıtları satır sonuyla ayırır. BigQuery gibi toplu içe aktarma araçları nesneleri birer birer okuyabilir. İndirilen UTF-8 dosyasında bayt sırası işareti bulunmaz ve dosya yeni satırla biter. Önizleme kısaltılsa bile kopyalama ve indirme tüm kayıtları içerir.

Tek tek kayıtları incelemek için [JSONL görüntüleyiciyi](../jsonl-viewer/) kullanın. Tek bir dizi bekleyen API için [CSV - JSON](../csv-to-json-converter/) aracını seçin. Kayıtları yeniden hesap tablosuna aktarmak için [JSONL - CSV](../jsonl-to-csv-converter/) aracını kullanın.
