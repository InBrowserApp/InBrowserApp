## Elektronik tablo hücrelerini HTML tablosuna dönüştürme

Excel veya Google Sheets’ten bir aralık kopyalayıp buraya yapıştırın. UTF-8 CSV veya TSV dosyası da açabilirsiniz. Elektronik tablo hücreleri genellikle sekme kullanır. Önizleme bir değeri yanlış yerden bölüyorsa ayırıcıyı elle seçin. Virgül, sekme, noktalı virgül ve dikey çizgi desteklenir.

Örneğin `001,"Tea, green",4` CSV kaydı üç alan içerir. Tırnak işaretleri ikinci alandaki virgülü korur. `001` içindeki baştaki sıfırlar korunur. Tırnak içindeki bir alanda gerçek tırnak işareti için iki çift tırnak kullanın. Boş satırlar atlanır, ancak boş hücreler sayılır. Her kayıt aynı sayıda alan içermelidir. Eksik alanı düzeltmek için [CSV düzenleyiciyi](/tr/tools/csv-editor/) kullanın.

## Anlamlı başlıklar oluşturma

İlk satırı sütun adları için, ilk sütunu da her satırın kalanını tanımladığında satır etiketleri için kullanın. Dönüştürücü ilgili `<th>` hücrelerine `scope="col"` veya `scope="row"` ekler. Kısa bir `<caption>`, örneğin “Avro cinsinden kahve fiyatları”, ekran okuyucu kullanıcıları için tabloyu tanımlayabilir. [İki başlıklı tablolar için W3C kılavuzuna](https://www.w3.org/WAI/tutorials/tables/two-headers/) bakın.

## Kodu kopyalama veya sayfa kaydetme

**HTML kopyala**, web sitesi veya CMS için yalnızca tabloyu kopyalar. **HTML indir**, tam bir UTF-8 sayfası kaydeder. Önizleme sitenin stillerini kullanır. Oluşturulan tablonun yerleşik stili yoktur; sayfanızın CSS’ini devralabilir. Tırnak içindeki satır sonları `<br>` olur ve `<b>` gibi metinler işaretleme olarak yorumlanmak yerine kaçışlanır.

Dönüştürme tarayıcınızda çalışır. Giriş sınırı 64 KiB, 2.000 hücre ve 50 sütundur. GitHub README dosyası için [Markdown tablo düzenleyiciyi](/tr/tools/markdown-table-editor/) deneyin.
