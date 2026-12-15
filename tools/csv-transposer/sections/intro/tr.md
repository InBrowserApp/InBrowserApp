## CSV dosyasında veya e-tabloda satırlarla sütunların yeri nasıl değiştirilir?

CSV veya TSV dosyası açtığınızda dönüşüm otomatik olarak başlar. Excel’den veya Google E-Tablolar’dan hücre kopyaladıysanız verileri yapıştırıp **Satırları sütunlara çevir** seçeneğine tıklayın. İlk satır ilk sütuna, tek sütunlu bir liste de tek satıra dönüşür. Değerlerin sırası değişmez. Orijinal dosyanız cihazınızda kalır.

Örneğin bu satış raporunda üç satır ve dört sütun var.

```csv
Ürün,Ocak,Şubat,Mart
Çay,18,21,16
Kahve,24,19,25
```

Devrik dönüşümden sonra her ay ayrı bir satırda yer alır. Tabloda artık dört satır ve üç sütun vardır.

```csv
Ürün,Çay,Kahve
Ocak,18,24
Şubat,21,19
Mart,16,25
```

## Başlıklara, tırnak işaretlerine ve eksik hücrelere ne olur?

Başlıklar ve yinelenen değerler dahil her satırdaki tüm hücreler aynı sütuna taşınır. Tırnak içindeki ayırıcılar, art arda iki kez yazılan çift tırnak işaretleri ve hücre içindeki satır sonları korunur. Araç, kısa satırların sağına en uzun satırla aynı genişliğe ulaşana kadar boş hücreler ekler. Bu boş hücrelerle birlikte tabloda en fazla bir milyon hücre olabilir.

Önizlemede sütun sayısı yanlışsa ayırıcıyı kendiniz seçin. Virgül, sekme, noktalı virgül veya dikey çizgi kullanabilirsiniz. Bir e-tablodan kopyaladığınız hücre aralığı için **Sekme** seçeneğini kullanın. Araç, UTF-8 kodlu dosyaları ve bayt sırası işareti içeren UTF-16 kodlu dosyaları okur. Önce satırları filtrelemek veya belirli sütunların yerini değiştirmek için [CSV Düzenleyici](/tr/tools/csv-editor/) aracını açın.

## Tabloyu kopyalama veya dosya indirme

**Tabloyu kopyala** komutu, verileri bir e-tabloya yapıştırabilmeniz için hücrelerin arasına sekme karakteri ekler. `00123` gibi kimlik kodlarının ve `=`, `+`, `-` veya `@` ile başlayan değerlerin başına tek tırnak işareti koyar. Böylece e-tablo bu değerleri metin olarak işler.

Alanlardaki özgün değerleri baştaki sıfırlarla birlikte korumak için ayırıcılı dosyayı indirin. E-tablo uygulaması dosyayı açarken bazı değerleri tarih, sayı veya formül olarak yorumlayabilir. Güvenmediğiniz kaynaklardan gelen verileri metin olarak içe aktarın. Bir Excel çalışma kitabı oluşturmak için indirdiğiniz dosyayı [CSV / TSV’den XLSX’e Dönüştürücü](/tr/tools/csv-to-xlsx-converter/) aracında açın.
