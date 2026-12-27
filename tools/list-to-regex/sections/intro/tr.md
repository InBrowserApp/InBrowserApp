## Bir metin sütununu düzenli ifadeye dönüştürün

Bir elektronik tablodan, anahtar kelime listesinden veya rapordan her satıra bir değer yapıştırın. Oluşturucu her girdiyi düz metin olarak ele alır. Boş satırları atlar, tamamen aynı tekrarları kaldırır ve büyük-küçük harf farklarını korur. Baştaki veya sondaki boşluklar önemliyse boşlukları kaldırma seçeneğini kapatın. Liste tarayıcınızda kalır.

Bir raporu birden fazla açılış sayfasına göre filtrelemek, bir ürün kimliği kümesinden herhangi birini bulmak veya bir markanın farklı yazılışlarını gruplamak için kullanın. Virgülle ayrılmış tek bir satır için önce [liste dönüştürücüyü](../comma-separated-list-converter/) kullanarak her girdiyi ayrı satıra koyun.

## Örüntü nasıl çalışır

`v1.2`, `C++` ve `A|B` içeren örneği deneyin. Değerlerin tamamını eşleştirmek `^(?:v1\.2|C\+\+|A\|B)$` üretir. Kaçırılmamış dikey çizgiler alternatifleri ayırır. Ters eğik çizgiler noktayı, artı işaretlerini ve `A|B` içindeki dikey çizgiyi gerçek karakter olarak yorumlatır. Yakalamayan grup, her iki çapayı tüm alternatiflere bağlar.

- **Değerin tamamı** hem `^` hem de `$` kullanır. `v1.2` ile eşleşir; `v1x2` ve `v1.20` ile eşleşmez.
- **İçerir** her iki çapayı kaldırır; böylece arama `Learn C++ today` içinde `C++` bulabilir.
- **Şununla başlar** yalnızca `^` işaretini tutar. `/shop/` gibi yol önekleri için kullanın.
- **Şununla biter** yalnızca `$` işaretini tutar. `.pdf` gibi uzantılar için kullanın.

Uzun girdiler önce gelir; böylece `cat` ve `catalog` aramasında `catalog` bütünüyle eşleşebilir. Örüntü uzunluğu, kaçırma işaretleri ve çapalar dahil UTF-16 kod birimleriyle sayılır.

## Sonuç nereye yapıştırılır

Örüntüyü bir düzenli ifade alanına veya [düzenli ifade test aracına](../regex-tester-replacer/) kopyalayın. Çıktıda çevreleyen eğik çizgiler veya bayraklar yoktur. Alt dize aramak için hedef araçta bir arama işlemi seçin. Her zaman alanın tamamını eşleştiren bir araç yine tam eşleşme gerektirir. Büyük-küçük harf duyarlılığı ve çok satırlı davranış hedef araca bağlıdır.

Örüntüyü kaynak kodda tırnak içindeki bir dizeye yerleştirirken ilgili dilin kaçırma kurallarını izleyin. Örneğin gerçek bir nokta, düzenli ifade alanında `\.`, JSON dizesinde ise `"\\."` olur. Bazı hizmetler örüntü uzunluğunu sınırlar; uzun bir liste reddedilirse daha küçük bir grup deneyin.
