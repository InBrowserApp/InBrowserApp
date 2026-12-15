## JSON dizisi JSON Lines biçimine nasıl dönüştürülür?

**JSON → JSONL** seçeneğini seçip bir JSON dizisi yapıştırın. Her öğeyi ayrı bir satıra yazmak için **JSONL biçimine dönüştür** düğmesine basın. UTF-8 kodlamalı bir dosya açtığınızda veya örneği yüklediğinizde dönüştürme işlemi hemen başlar. Dosya uzantısı `.jsonl` veya `.ndjson` ise dönüştürme yönü otomatik olarak JSONL’den JSON’a ayarlanır.

Örneğin bir API, iki olayı tek bir dizide döndürebilir.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

JSONL dosyasında iki kayıt bulunur. Kayıtları çevreleyen köşeli parantezler ve satırların arasında virgül yoktur.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## JSONL veya NDJSON verileri JSON dizisine nasıl dönüştürülür?

Günlük kayıtlarını veya dışa aktarılan kayıtları tek bir dizide birleştirmek için **JSONL → JSON** yönünü seçin. Boş olmayan her satırda tek bir tam JSON değeri bulunmalıdır. Her kayıt bir nesne, dize, sayı, mantıksal değer, `null` veya dizi olabilir. İç içe geçmiş bir dizi tek bir öğe olarak kalır.

Dönüştürücü boş satırları atlar. Bir kayıt eksikse kaynak dosyadaki satır numarasını gösterir. Satırı düzeltip yeniden dönüştürün veya kayıtları tek tek incelemek için [JSONL Görüntüleyici ve Doğrulayıcı](/tr/tools/jsonl-viewer/) aracını açın.

## Dönüştürme sırasında neler korunur?

Kayıtların sırası, `9007199254740993` gibi büyük tam sayı biçimindeki kimlikler ve dizelerdeki boşluklar korunur. Kaydın tek satıra sığması için dize içindeki satır sonlarını `\n` olarak yazın. Tek bir JSON nesnesi bir satıra dönüşür. Bu satırı tekrar JSON biçimine dönüştürdüğünüzde nesneyi içeren bir dizi elde edersiniz. Boş bir diziden boş bir JSONL dosyası oluşur.

Dosyalar tarayıcınızda kalır. Önizlemede sonucun yalnızca bir kısmı görünse de tamamını kopyalayabilir veya indirebilirsiniz. Her nesnenin ayrı bir satırda yer aldığı bir elektronik tablo için [JSONL’den CSV’ye Dönüştürücü](/tr/tools/jsonl-to-csv-converter/) aracını kullanın.
