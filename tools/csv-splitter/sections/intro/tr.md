## CSV dosyasını satır sayısına göre bölme

İçe aktarma aracınız dosya başına belirli sayıda satır kabul ediyorsa bu araçla CSV dosyanızı parçalara ayırabilirsiniz. Bir CSV dosyası seçin veya sürükleyip bırakın. **Dosya başına veri satırı** alanına sınırı yazıp **CSV'yi böl** düğmesine tıklayın. ZIP'i indirin ve içindeki numaralı CSV dosyalarını sırayla içe aktarmadan önce arşivden çıkarın.

## 2.500 veri satırlı örnek

`orders.csv` dosyasını `orders-part-1.csv`, `orders-part-2.csv` ve `orders-part-3.csv` olarak bölmek için sınırı 1.000 olarak ayarlayın. Bu parçalar sırasıyla 1.000, 1.000 ve 500 veri satırı içerir. Her parçada özgün başlık satırı bulunduğu için dosyaları ayrı ayrı içe aktarabilirsiniz. İçe aktarma aracı başlık satırını da sayıyorsa bölmeden önce satır sınırından bir çıkarın.

## Başlık satırı, çok satırlı hücreler ve dosya biçimleri

İlk kayıt, başlık satırı olarak kullanılır. Boş satırlar ve tırnak içindeki alanlarda bulunan satır sonları, CSV kurallarına göre işlenir. Tırnak içindeki çok satırlı bir teslimat adresi veya not, aynı veri satırında kalır. Bir elektronik tablo uygulaması `00123` gibi değerleri daha sonra sayı olarak gösterse bile bu değerler dosyada metin olarak aynen korunur.

Araç, UTF-8 dosyalarının ve bayt sırası işareti (BOM) içeren UTF-16 dosyalarının özgün ayırıcısını ve karakter kodlamasını korur. CSV işleme ve ZIP oluşturma tarayıcınızda gerçekleşir. Bölmeden önce sütun başlıklarını veya dosya içeriğini incelemek için [CSV Düzenleyici](../csv-editor/) aracını, bir sütundaki değerleri eşleştirerek tabloları birleştirmek için [CSV Dosyalarını Sütuna Göre Birleştirme](../join-csv-files/) aracını kullanabilirsiniz.
