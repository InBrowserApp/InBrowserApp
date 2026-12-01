## CSV kayıtlarını SQL INSERT komutlarına dönüştürme

Verilerinizi yapıştırın veya cihazınızdan UTF-8 kodlu bir CSV ya da TSV dosyası açın. SQLite veya PostgreSQL’i seçin, hedef tablo adını girin ve **SQL oluştur** düğmesine basın. Dönüştürücü virgül, noktalı virgül ve sekme ayırıcılarını destekler. Ayırıcı otomatik olarak yanlış algılanırsa kendiniz seçin. Oluşturulan `INSERT` komutlarını önizleyin, kopyalayın veya `.sql` dosyası olarak indirin. Dönüştürme tarayıcınızda yapılır.

## Verileri mevcut bir tabloyla eşleştirme

Tablo adını veritabanında göründüğü gibi girin. Tabloyu şema adıyla belirtmek için isteğe bağlı şema alanını kullanın. Örneğin PostgreSQL’de `public` yazabilirsiniz. İlk CSV kaydı sütun adlarını içeriyorsa veriler bu adlara göre sütunlara yerleştirilir. Sütun başlığı olmayan dosyalarda bu seçeneği kapatın ve alanları hedef tablodaki sütunlarla aynı sıraya koyun. Her veri kaydında aynı sayıda alan bulunmalıdır.

## Metin değerlerini koruma ve boş alanları işleme

Dönüştürücü `0012` gibi değerleri, `O'Connor` gibi adları ve satır sonu içeren metinleri de kapsayacak şekilde her alanı tek tırnak içine alır. Veritabanının değerleri nasıl saklayacağını hedef sütunların türleri belirler. Metin türündeki bir sütunda `0012` başındaki sıfırları korur. Boş alanlar varsayılan olarak boş metne dönüşür. Bunların yerine SQL `NULL` değeri eklemek için **Boş alanları NULL olarak yaz** seçeneğini açın.
