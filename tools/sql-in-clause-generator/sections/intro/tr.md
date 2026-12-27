## Elektronik tablo sütununu SQL filtresine dönüştürme

Başlıksız bir sütunu kopyalayıp her satıra bir değer yapıştırın. Listedeki herhangi bir değerle eşleşmek için **IN**, eşleşmeleri dışlamak için **NOT IN** seçin. Parçayı sorgunuzdaki sütun adından sonraya kopyalayın. Oluşturucu yerel çalışır ve veritabanına bağlanmaz.

Örneğin aşağıdaki üç ürün kodunu yapıştırın.

```text
0012
O'Brien
ACME, West
```

Metin modunda oluşan filtre aşağıdaki gibi bir sorguda kullanılabilir.

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

SQL sabitindeki kesme işareti iki kez yazılır. Virgül son kodun parçası olarak kalır. Değerler virgülle ayrılmış tek satırdaysa önce [liste dönüştürücüyü](/tr/tools/comma-separated-list-converter/) kullanarak her öğeyi ayrı satıra alın.

## Tam sayıları ne zaman kullanmalıyım?

Posta kodları, başında sıfır bulunan hesap numaraları ve adlar için **Metin** seçili kalsın. Değerleri SQL tırnakları olmadan ham olarak girin. Tam sayı modu isteğe bağlı işaretli tam sayıları kabul eder ve baştaki sıfırları kaldırır. Büyük kimliklerin tüm rakamlarını korur ancak veritabanı sütununuz bunların aralığını desteklemelidir.

Boş satırlar atlanır. Baştaki ve sondaki boşluklar önemliyse kırpmayı kapatın. Yinelenenleri kaldırmak biçimlendirmeden sonraki ilk değeri korur. Uzun listelerde her SQL değerini ayrı satıra koyun ve sorgunun kalanını [SQL biçimlendiriciyle](/tr/tools/sql-formatter-and-linter/) düzenleyin.

## NULL ve ters eğik çizgiler nasıl işlenir?

Metin modunda NULL, `'NULL'` dizesine dönüşür. Veritabanı null değeri için `IS NULL` gerekir. Belirli değerleri dışlarken kodu eksik satırları dahil etmek için `code NOT IN ('A', 'B') OR code IS NULL` gibi bir koşul kullanın.

SQLite veya `standard_conforming_strings` etkin PostgreSQL kullanın. Ters eğik çizgiler olduğu gibi kalır. Diğer ayarlar ve veritabanları bunları farklı yorumlayabilir. Uygulama kodunda değerleri sorgu parametreleri olarak bağlayın. Büyük veri kümeleri için bir hazırlık tablosuna yükleyip birleştirmeyi değerlendirin.
