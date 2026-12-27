## RIS dosyası Excel'de nasıl açılır?

Kaynaklarınızı bir araştırma veritabanından veya Zotero ya da EndNote gibi bir kaynak yöneticisinden dışa aktarın. RIS seçin ve tarama için gerekiyorsa özetleri ve anahtar kelimeleri dahil edin. UTF-8 dosyasını buraya bırakın, önizlemeyi kontrol edin ve CSV'yi indirin. Excel veya Google Sheets'te virgülle ayrılmış dosya olarak içe aktarın. Baştaki sıfırları ve özgün tarihleri korumak için tanımlayıcı ve tarih sütunlarını metin olarak ayarlayın.

Yinelenenler dahil her kaynak bir satır olur. Dönüştürücü yerel çalışır ve eksik üst verileri aramaz. Dosya sınırı 10 MiB, tablo sınırı bir milyon hücredir.

## Sütun başlıkları ne anlama gelir?

CSV özgün iki karakterli RIS etiketlerini başlık olarak korur. Kayıt `TY` (tür) ile başlar ve sınırı belirleyen, sütunu olmayan `ER` ile biter. Yaygın alanlar başlık için `TI`, yazar için `AU`, yayın tarihi için `PY`, DOI için `DO`, özet için `AB` ve anahtar kelimeler için `KW`'dir.

Örneğin **Lee, Kim** ve **Costa, Ana** içeren iki `AU` satırı tek hücrede **Lee, Kim | Costa, Ana** olur. Devam satırları boşluklarla birleştirilir. Eksik alanlar boş kalır. `TI` ve `T1` gibi alternatif etiketler, önizlemede ikisi de başlık olarak gösterilse bile ayrı sütunlarda kalır. Baştaki kesme işareti, tablo yazılımının formül olarak okuyabileceği metni korur.

## Literatür taraması hazırlama

Tabloyu yıla göre sıralayın veya dahil etme kararları ve notlar için sütunlar ekleyin. RIS dosyasını özgün kaynak kitaplığınız olarak saklayın. BibTeX veya biçimlendirilmiş atıflar için [Kaynakça Dönüştürücüyü](/tr/tools/bibliography-converter/) kullanın. Tarama öncesi yinelenen DOI'leri incelemek için [CSV Yinelenenleri Kaldırıcıyı](/tr/tools/csv-duplicate-remover/) deneyin.
