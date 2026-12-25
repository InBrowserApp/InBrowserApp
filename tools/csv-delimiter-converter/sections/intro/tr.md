## Hücreleri bölmeden CSV ayırıcısını değiştirme

Bir tablo yapıştırın veya CSV, TSV ya da metin dosyası açın. Girdi ayırıcısını ve sütun sayısını kontrol edin. Dosyada ondalık ayırıcı olarak virgül kullanılıyorsa veya birden fazla noktalama işareti varsa girdi ayırıcısını kendiniz seçin. Otomatik algılama özellikle tek satırlı veya tek sütunlu tablolarda yanılabilir. Dosyanın başında farklı bir ayırıcı belirtilmedikçe veya siz başka bir ayırıcı seçmedikçe araç, TSV dosyalarında alanların sekmeyle ayrıldığını varsayar.

Çıktı ayırıcısını verileri aktaracağınız uygulamaya göre seçin. Otomatik modda araç, virgülle ayrılmış CSV verilerini TSV’ye dönüştürür. Girdi ayırıcısı sekme, noktalı virgül veya dikey çizgiyse çıktıda virgül kullanır. Dönüştürülen metni kopyalayın veya dosyayı indirin. Verileriniz tarayıcınızda yerel olarak işlenir.

## Excel’den dışa aktarılan dosyada noktalı virgülleri virgüle dönüştürme

Bazı bölgesel ayarlarda ondalık ayırıcı olarak virgül, sütunları ayırmak içinse noktalı virgül kullanılır. Örneğin `001;"Lee, Sam";12,50` satırı, virgülle ayrılmış CSV’de `001,"Lee, Sam","12,50"` olur. Ad ve fiyat ayrı ayrı kendi hücrelerinde kalır. Tüm virgülleri veya noktalı virgülleri elle değiştirmek hücrelerdeki değerleri bozabilir.

Araç ilk satırı, boş alanları, boş satırları ve tırnak içindeki hücrelerde bulunan satır sonlarını korur. Tırnak içine alınmış bir alanda metnin parçası olan her çift tırnak işaretini iki kez yazar. Başka yaygın ayırıcılar içeren veya başında ya da sonunda boşluk bulunan hücreleri de tırnak içine alabilir. Dönüştürme sırasında sayılar, tarihler ve formüller metin olarak kalır.

## İçe aktarmadan önce neleri kontrol etmelisiniz?

İndirilen dosyalar UTF-8 kodlamasını kullanır. Dosyanın başındaki `sep=;` gibi bir Excel yönergesi girdi ayırıcısını belirler ve çıktıya eklenmez. Açacağınız dosyalar için UTF-8 veya bayt sırası işareti (BOM) içeren UTF-16 kodlamasını kullanın. Sekmeyle ayrılmış çıktıda alanlar CSV kurallarına göre tırnak içine alınır. Verileri içe aktaracağınız uygulamanın tırnak içindeki alanları desteklediğini kontrol edin.

E-tablo uygulamaları metin dosyalarını açarken baştaki sıfırları silebilir veya formülleri çalıştırabilir. Kimlik numaralarını ve diğer tanımlayıcıları metin olarak içe aktarın. Güvenmediğiniz kaynaklardan gelen değerleri e-tabloda açmadan önce inceleyin. Tek tek hücreleri değiştirmek için [CSV Düzenleyici](/tr/tools/csv-editor/), Excel çalışma kitabı oluşturmak için [CSV / TSV’den XLSX’e Dönüştürücü](/tr/tools/csv-to-xlsx-converter/), tek bir listeyi dönüştürmek için [Virgülle Ayrılmış Liste Dönüştürücü](/tr/tools/comma-separated-list-converter/) aracını kullanın.
