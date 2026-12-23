## CSV nasıl XML’e dönüştürülür?

Bir elektronik tablo aralığı yapıştırın veya UTF-8 CSV ya da TSV dosyası açın. Algılanan ayırıcıyı önizlemede kontrol edin. İlk satır sütun adlarını içeriyorsa başlık seçeneğini açık tutun. Aksi halde ilk satır veri olur ve sütunlar `column1`, `column2` gibi adlandırılır.

Kök öğe belgeyi kapsar. Her veri satırı bir alt öğe olur. Ürün kataloğu için `rows` yerine `catalog`, `row` yerine `product` yazın. `sku,title` başlığıyla `001,"Tea & coffee, 2 kg"` kaydı şu XML’i üretir.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Alışılmadık sütun adlarına ne olur?

`sku` gibi benzersiz başlıklar öğe adına dönüşür. Herhangi bir başlık boş, yinelenmiş veya desteklenen adlandırma kurallarının dışındaysa her değer bir field öğesi kullanır; örneğin `<field name="Unit price">12.50</field>`. Bu, yazımı ve sütun sırasını korur. İçe aktarma aracınız belirli etiketler gerektiriyorsa başlıkları [CSV düzenleyicide](/tr/tools/csv-editor/) yeniden adlandırın.

## İçe aktarmaya hazırlık

Değerler metin olarak kalır. Boş hücreler boş öğeler üretir. Ayırıcı veya satır sonu içeren alanları tırnak içine alın ve içlerindeki tırnakları iki kez yazın. Boş satırlar atlanır. Her kayıtta aynı sayıda alan bulunmalıdır.

Dönüştürme yerel olarak çalışır. Girdi 256 KiB, 100 sütun ve 50.000 hücreyle sınırlıdır. XML çıktısı 2 MiB ile sınırlıdır. Gerekli bir şema için sonucu [XML şema doğrulayıcıyla](/tr/tools/xml-schema-validator/) kontrol edin. Mevcut bir belgeden satır çıkarmak için [XML’den CSV’ye](/tr/tools/xml-to-csv-converter/) aracını kullanın.
