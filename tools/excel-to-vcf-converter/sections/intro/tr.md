## Excel listesini telefon kişilerine dönüştürün

Bir XLSX veya XLS çalışma kitabı açın ve çalışma sayfası seçin. Her kişi için bir satır kullanın. Dönüştürücü, seçilen görünür sayfadaki boş olmayan satırları, filtrelenmiş veya gizlenmiş satırlar dahil, okur. Dosyayı açmadan önce hariç tutmak istediğiniz satırları kaldırın. İşlem tarayıcınızda gerçekleşir.

İlk satırda başlıklar varsa başlık seçeneğini etkinleştirin. Önerilen sütunları kontrol edin ve özel başlıkları eşleştirin. Sütun harfleri, tekrarlanan başlıkları ayırt eder. Başlıksız bir listede ilk kişiyi dahil etmek için seçeneği kapatın.

## Adları ve telefon numaralarını kontrol edin

Örneğin `Client` adlı sütunu tam adla, `Mobile` sütununu telefon numarasıyla eşleştirin. `Alex Rivera` ve `+1 202 555 0142` içeren satır bir kişi olur. Tam ad boşsa dönüştürücü ad ve soyadını birlikte kullanır; bunlar da yoksa sırasıyla şirket, telefon veya e-postayı kullanır. Tanımlayıcı içermeyen satırlar atlananlar arasında sayılır.

Ülke kodlarını ve baştaki sıfırları korumak için telefon numaralarını metin olarak saklayın. Dönüştürücü, kaydedilmiş görüntüleme biçimindeki sıfırları koruyabilir ancak Excel’in zaten kaldırdığı veya yuvarladığı rakamları geri getiremez. Dönüştürmeden önce formülleri yeniden hesaplayın ve çalışma kitabını kaydedin.

## VCF dosyasını içe aktarın

Seçilen sayfa için UTF-8 kodlamalı tek bir vCard 3.0 dosyası indirin. VCF dosyasını kişiler uygulamanızda açın veya Google Kişiler’de İçe aktar bölümünden seçin. Bu dönüştürücü kişi başına bir telefon numarası ve bir e-posta adresi dışa aktarır. Aynı listeyi iki kez içe aktarmak yinelenen kişiler oluşturabilir.

CSV listesi için [vCard ve CSV dönüştürücüyü](../vcard-csv-converter/) kullanın. Kartları ayrı dosyalara ayırmak için [VCF bölücüyü](../vcf-splitter/) kullanın.
