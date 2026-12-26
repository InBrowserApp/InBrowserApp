## URL listesini tarayıcı yer işaretlerine dönüştürün

Her satıra bir tam web adresi yapıştırın veya UTF-8 kodlu TXT, CSV ya da TSV dosyası açın. Basit bir listede her URL yer işareti başlığı olarak kullanılır. Bağlantıları adlandırmak ve klasörlerde düzenlemek için Excel veya Google Sheets tablosunu başlık satırıyla birlikte kopyalayın.

### CSV dosyasını klasörlü yer işaretlerine dönüştürün

`URL`, `Title` ve `Folder` sütun adlarını istediğiniz sırayla kullanın. Yalnızca `URL` zorunludur. Sütunları virgül, noktalı virgül veya sekmeyle ayırın. Virgülle ayrılmış dosyada virgül içeren başlıkları çift tırnağa alın.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Bu örnek, News yer işaretini içeren bir Work klasörü ve rehberi içeren bir Reading alt klasörü oluşturur. Klasör adları arasında `/` kullanın; en fazla 20 düzey kullanılabilir. Üst düzey yer işareti için klasörü boş bırakın. Aynı yollar bir klasörü paylaşır. Aynı kaynağın farklı klasörlerde bulunabilmesi için yinelenen URL’ler korunur.

### İndirilen HTML dosyasını içe aktarın

`bookmarks.html` dosyasını indirmeden önce atlanan kayıtları kontrol edin. Yalnızca gömülü giriş bilgileri içermeyen tam HTTP ve HTTPS adresleri kabul edilir. Önizleme en fazla 50 yer işareti gösterir. İndirilen dosya, kabul edilen tüm yer işaretlerini Netscape Bookmarks HTML biçiminde içerir.

Masaüstünde Chrome veya Edge’in yer işareti ya da sık kullanılanlar yöneticisini açın ve HTML dosyasından içe aktarma seçeneğini belirleyin. Firefox’ta yer işaretlerini yönet ekranını, ardından içe aktarma ve yedekleme menüsünü ve HTML’den yer işaretlerini içe aktarma seçeneğini açın. Dosyayı yeniden içe aktarmak kopyalar oluşturabilir.

Notlardaki adresleri toplamak için [metinden URL çıkarın](/tr/tools/url-extractor/). İçe aktarmadan önce tabloyu [CSV düzenleyicide](/tr/tools/csv-editor/) kontrol edin.
