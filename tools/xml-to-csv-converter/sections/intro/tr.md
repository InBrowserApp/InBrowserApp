## XML kayıtlarını elektronik tablo satırlarına dönüştürün

XML yapıştırın veya UTF-8 dosyası açın. Dönüştürücü yinelenen bir öğe önerir. Yolunu ve eşleşme sayısını kontrol edin, ardından virgül, noktalı virgül veya sekme seçip sonucu indirin. İşlem tarayıcınızda kalır.

Örneğin `<catalog>` içinde iki `<item>` öğesi varsa iki satır elde etmek için `/catalog/item` seçin. `<item id="007"><name>Tea</name></item>` gibi bir girdi, `007` ve `Tea` değerleriyle `item/@id` ve `item/name` oluşturur. Baştaki sıfırları korumak için elektronik tabloda kimlik sütununu metin olarak içe aktarın.

## İç içe XML alanları nasıl işlenir?

- Öğe adları `/` ile ayrılmış yollar oluşturur. Öznitelikler `@` ile başlar. Ad alanı önekleri adlarda kalır. Ad alanı bildirimleri çıkarılır.
- Yinelenen alanlar `item/tag` ve `item/tag[2]` gibi ayrı sütunlar kullanır. Eksik değerler ve boş alanlar boş hücre olarak görünür. Sütunlar alanların ilk görünme sırasını izler.
- Daha derin bir satır öğesi seçmek üst ve kardeş öğeleri dışlar. Örneğin `/catalog/item/tag`, öğe kimliği olmadan etiket başına bir satır verir.

## CSV’yi açmadan önce neyi kontrol etmeliyim?

Ayırıcı, tırnak veya satır sonu içeren alanlar otomatik olarak tırnak içine alınır. Elektronik tablo formülü olarak çalışabilecek değerler için dönüştürücü varsayılan olarak etkin bir kesme işareti öneki sunar. Tanımadığınız verilerde bunu açık tutun.

CSV düzenli kayıtlarda en iyi sonucu verir. Alt öğelerle karışmış metnin sırasını koruyamaz veya eksik değerleri boş değerlerden ayıramaz. Hiyerarşik veriler için [XML’den JSON’a dönüştürücüyü](/tr/tools/xml-to-json-converter/) deneyin. Oluşan tabloyu düzenlemek için [CSV düzenleyiciyi](/tr/tools/csv-editor/) açın.
