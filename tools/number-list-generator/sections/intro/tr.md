## E-tablo için sıralı sayılar oluşturma

Başlangıcı, bitişi ve adımı girin. E-tablo sütunundaki her satıra bir sayı yapıştırmak için **Yeni satır** seçeneğini koruyun. Tek satırda birden çok sütuna yaymak için **Sekme** seçin. Virgül, aynı satırdaki öğelerin arasına virgül ve boşluk ekler.

Seri numaraları için başlangıca `007`, bitişe `012`, adıma `2` girin. Ön ek olarak `INV-`, son ek olarak `.txt` ekleyin. Liste `INV-007.txt`, `INV-009.txt` ve `INV-011.txt` içerir. Her ad metindir. İndirme, bunları tek bir TXT dosyasına kaydeder.

## Son sayı neden bazen görünmez?

Bitiş bir sınırdır. Yalnızca adım tam olarak bu değere ulaşırsa görünür. 10'dan 1'e 2 adımla `10, 8, 6, 4, 2` elde edilir. Her iki yönde de adımı pozitif tutun. Başlangıç ve bitiş eşitse tek bir öğe oluşur.

## Yapıştırırken baştaki sıfırları koruma

Aralığın iki ucundan birindeki baştaki sıfırlar en az basamak sayısını belirler. Üç basamak için `001`, sıfır eklemeden başlamak için `1` kullanın. E-tablonun sıfırları koruması için yapıştırmadan önce hedef hücreleri metin olarak biçimlendirin.

Mevcut satırları numaralandırmak için [satır numarası ekleme](/tr/tools/add-line-numbers/) aracını kullanın. Rastgele seçilen değerler için [Rastgele Sayı Oluşturucu](/tr/tools/random-number-generator/) aracını kullanın.
