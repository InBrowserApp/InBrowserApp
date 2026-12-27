## BibTeX dosyasını Excel veya Google Sheets içinde açın

Kitaplığınızı Zotero veya JabRef üzerinden UTF-8 kodlamalı bir `.bib` dosyası olarak dışa aktarın ya da bir LaTeX projesindeki kaynakçayı kullanın. Dosyayı buraya bırakın, önizlemeyi kontrol edin ve CSV dosyasını indirin. İçe aktarırken ayırıcı olarak virgül kullanın. Baştaki sıfırları korumak için tanımlayıcı sütunlarını metin olarak ayarlayın.

Her kayıt özgün sırada bir satıra dönüşür. Tekrarlanan atıf anahtarları ayrı satırlarda kalır. Dönüştürücü tarayıcınızda çalışır ve en fazla 10 MiB boyutunda dosyaları ve bir milyon hücreli tabloları kabul eder.

## BibTeX alanlarına ne olur?

`@article{parks2024,` ile başlayan bir kayıtta ilk iki sütun `parks2024` değerli `citation_key` ve `article` değerli `entry_type` olur. Alan adları küçük harfli sütun başlıklarına dönüşür. `author = {Lee, Kim and Costa, Ana}` gibi bir alan **Lee, Kim and Costa, Ana** içeren tek bir hücre olur. Eksik alanlar boş kalır.

Basit değerlerin dışındaki süslü parantezler veya tırnak işaretleri kaldırılır. İç parantezler, LaTeX komutları, makro adları ve `#` ile birleştirilmiş ifadeler metin olarak korunur. Dönüştürücü yorumları, `@string` tanımlarını ve `@preamble` bloklarını atlar. Makroları genişletmez veya diğer kayıtlardan alan devralmaz. Baştaki kesme işareti, hesap tablosunun formül olarak yorumlayabileceği metni korur.

## Literatür taraması için kaynakları inceleyin

Yıla veya anahtar kelimelere göre filtreleyin, eleme kararları için bir sütun ekleyin ve tekrarlanan DOI bilgilerini kontrol etmek için [CSV Yinelenen Kayıt Temizleyici](../csv-duplicate-remover/) aracını kullanın. Paylaşmadan önce notları ve ek dosya yollarını inceleyin. Atıflar için özgün kaynakçayı saklayın.

RIS dışa aktarımları için [RIS'ten CSV'ye Dönüştürücü](../ris-to-csv-converter/) aracını kullanın. Biçimlendirilmiş bir kaynakça oluşturmak için [Kaynakça Dönüştürücü](../bibliography-converter/) aracını kullanın.
