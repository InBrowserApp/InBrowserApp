## CSV dosyasını boyuta veya satır sayısına göre bölme

Bir yükleme formu her CSV’nin boyutunu sınırlıyorsa **Dosya boyutu**, içe aktarma aracı kayıt sayısını sınırlıyorsa **Satır sayısı** seçeneğini seçin. **CSV'yi böl** seçeneğini seçin, ZIP’i indirin ve numaralı dosyaları sırayla içe aktarmadan önce arşivden çıkarın.

## CSV dosyasını en fazla 5 MB’lık dosyalara bölme

**CSV başına en büyük boyut** değerini `5` olarak ayarlayın ve **MB** seçin. Arşivden çıkarılan her dosya en fazla 5.000.000 bayt içerebilir. 500 KB sınırı için **KB** seçin ve `500` girin. Bir KB 1.000 bayttır. Sınır her CSV’ye sıkıştırmadan önce uygulanır; bu nedenle ZIP’in kendisi daha büyük veya küçük olabilir.

Her parça başlık satırını içerir. Araç, tırnak işaretleri, satır sonları, varsa bayt sırası işareti ve ayırıcı yönergesi dahil gerçekten kodlanmış baytları sayar. Sonraki kayıt sınırı aşacaksa yeni bir dosya başlatır. Uzun bir not, bir parçanın diğerinden daha az satır içermesine neden olabilir. Bir kayıt ve başlığı boş bir parçaya sığmazsa mesaj, veri satırını ve gereken bayt sayısını belirtir. Yeniden denemeden önce sınırı artırın veya o satırı düzenleyin.

## 2.500 veri satırlı örnek

`orders.csv` dosyasını `orders-part-1.csv`, `orders-part-2.csv` ve `orders-part-3.csv` olarak bölmek için sınırı 1.000 olarak ayarlayın. Bu parçalar sırasıyla 1.000, 1.000 ve 500 veri satırı içerir. Her parçada özgün başlık satırı bulunduğu için dosyaları ayrı ayrı içe aktarabilirsiniz. İçe aktarma aracı başlık satırını da sayıyorsa bölmeden önce satır sınırından bir çıkarın.

## Başlık satırı, çok satırlı hücreler ve dosya biçimleri

İlk kayıt, başlık satırı olarak kullanılır. Boş satırlar ve tırnak içindeki alanlarda bulunan satır sonları, CSV kurallarına göre işlenir. Tırnak içindeki çok satırlı bir teslimat adresi veya not, aynı veri satırında kalır. Bir elektronik tablo uygulaması `00123` gibi değerleri daha sonra sayı olarak gösterse bile bu değerler dosyada metin olarak aynen korunur.

Araç, UTF-8 dosyalarının ve bayt sırası işareti (BOM) içeren UTF-16 dosyalarının özgün ayırıcısını ve karakter kodlamasını korur. CSV işleme ve ZIP oluşturma tarayıcınızda gerçekleşir. Sütun başlıklarını kontrol etmek veya uzun bir kaydı düzenlemek için [CSV Düzenleyici](../csv-editor/) aracını kullanın. Parçaları yeniden birleştirmek için [CSV Dosyalarını Birleştir](../merge-csv-files/) aracını kullanın ve dosyaları sayısal sırada tutun.
