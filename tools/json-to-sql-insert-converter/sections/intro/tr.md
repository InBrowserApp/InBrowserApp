## API yanıtını SQL satırlarına dönüştürün

Bir JSON nesnesi veya nesne dizisi yapıştırın ya da UTF-8 dosyası açın. İfadeleri çalıştıracak veritabanını seçin ve mevcut tablo adını çevresinde tırnak olmadan girin. Gerekirse şemayı ayrı girin. SQL’i kopyalamadan veya indirmeden önce önizlemeyi kontrol edin. Dönüştürücü yerel çalışır ve veritabanınıza bağlanmaz.

Örneğin SQLite ve `users` tablosuyla bu girdi

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

şunu üretir:

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## JSON değerleri SQL’e nasıl eşlenir?

Her farklı üst düzey anahtar tırnaklı sütun adı olur. Eksik anahtar ve JSON `null` değerinin ikisi de SQL `NULL` üretir; dolayısıyla eksik alan sütun varsayılanını tetiklemez. Boş dizeler boş kalır. SQLite yalnızca harf büyüklüğü farklı ASCII sütun adlarını aynı sayar.

Sayılar yazıldıkları gibi üretilir. Saklanan duyarlılığı veritabanı ve sütun türü belirler. `"0012"` gibi kimlikleri metin sütunlarında dize olarak tutun. Mantıksal değerler PostgreSQL’de `TRUE` veya `FALSE`, SQLite’ta `1` veya `0` olur.

İç içe nesne ve diziler JSON metni olarak birlikte kalır. İç içe özellikleri sütunlara ayırmak için önce [JSON düzleştiriciyi](../json-flattener/) kullanın. Elektronik tablo verileri için [CSV’den SQL’e dönüştürücüyü](../csv-to-sql-insert-converter/) kullanın.

Çıktı en fazla 500 satırlık gruplar kullanır. Çalıştırmadan önce sütun türlerini, kısıtları ve izinleri kontrol edin. Ekleme işlemini tekrarlamak veriyi çoğaltabilir veya benzersizlik kısıtını ihlal edebilir.
