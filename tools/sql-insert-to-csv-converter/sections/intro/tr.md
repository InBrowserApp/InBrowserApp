## INSERT ifadelerini CSV’ye dönüştürme

Bir veya daha fazla `INSERT INTO` ifadesi yapıştırın ya da UTF-8 SQL dosyası açın. Dönüştürme veritabanına bağlanmadan tarayıcınızda çalışır. Düzenledikçe önizleme güncellenir. Başlangıç verilerini elektronik tabloda incelemek için tam CSV’yi kopyalayın veya indirin.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Sütun listesi başlığı sağlar. Liste yoksa CSV ilk veri satırıyla başlar. İfadeler arasında tablo adını, isteğe bağlı şemayı, sütun sırasını ve tanımlayıcı tırnaklamasını tutarlı tutun. İfadeleri noktalı virgülle ayırın.

## Hangi SQL kullanılabilir?

Ondalık sayılar, Boole değerleri, `NULL` ve tek tırnaklı dizeler içeren düz `INSERT INTO … VALUES` kullanın. Dize içindeki kesme işaretini iki kez yazın. Dizelerdeki virgüller ve satır sonları aynı alanda kalır. Normal dizelerde ters eğik çizgiler olduğu gibi yorumlanır. PostgreSQL kaçış dizelerinde yalnızca iki ters eğik çizgi ve kaçırılmış kesme işaretleri desteklenir. Boşluk içeren tanımlayıcıları çift tırnak veya ters tırnak içine alın.

Bu araç sabit satırları okur. Sorgu çalıştıramaz, işlevleri değerlendiremez, varsayılanları uygulayamaz veya veritabanı dökümünü geri yükleyemez. Önce şema tanımlarını ve diğer ifadeleri kaldırın. Gerçek bir SQLite veritabanı için [SQLite görüntüleyicisini](/tr/tools/sqlite-viewer/) açın. Elektronik tablo satırlarından ifade oluşturmak için [CSV’den SQL INSERT’e dönüştürücüyü](/tr/tools/csv-to-sql-insert-converter/) kullanın.

## NULL, metin ve elektronik tablo formülleri

Varsayılan olarak SQL `NULL` ve boş dize boş alan üretir. NULL seçeneği eksik değerleri `NULL` metni olarak yazar ve bu, `'NULL'` dize sabitiyle aynı görünür. CSV veritabanı türlerini saklamaz.

Formül koruması elektronik tablo formüllerini tetikleyebilecek metne kesme işareti ekler. Özgün metne ihtiyacınız varsa yalnızca güvenilir girdiler için kapatın. Baştaki sıfırları ve uzun sayıları korumak için tanımlayıcıları elektronik tabloya metin olarak aktarın. [CSV düzenleyicisi](/tr/tools/csv-editor/) dışa aktarılan alanları incelemeye yardımcı olur.
