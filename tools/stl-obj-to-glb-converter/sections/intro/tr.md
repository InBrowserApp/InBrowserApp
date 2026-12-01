## STL veya OBJ modelini GLB’ye dönüştürme

Bir STL veya OBJ dosyası seçin ya da örnek modellerden birini deneyin. Dokulu bir OBJ için model dosyasını, MTL malzeme kitaplığını ve PNG, JPEG veya WebP biçimindeki doku dosyalarını birlikte seçin. Dönüştürücü ağı, desteklenen malzemeleri ve görselleri tek bir ikili glTF 2.0 dosyasına gömer. Sonucu kontrol etmek için modeli önizlemede döndürün, ardından **GLB indir** düğmesine tıklayın. Dönüştürme işleminin tamamı cihazınızda gerçekleşir.

Bir web sitesi, sunum veya 3B görüntüleyici için tek dosya istediğinizde GLB kullanın. STL genellikle 3B baskı için üçgenlerden oluşur. OBJ ayrıca adlandırılmış grupları, doku koordinatlarını ve malzeme referanslarını içerebilir. İlgili dosyalar mevcutsa bu özellikler aktarılır.

## OBJ malzemelerini ve dokularını dahil etme

OBJ ve MTL dosyalarında belirtilen özgün dosya adlarını koruyun. Dokular alt klasörlerdeyse veya birden fazla doku dosyasının adı aynıysa **Klasör aç** seçeneğini kullanın. OBJ modelini önceden açtıysanız eşleşen MTL dosyasını ve görselleri dahil etmek için **Malzeme ve doku ekle** seçeneğini kullanın. Bazı dosyalar eksik olsa bile OBJ modeli bulunan malzemelerle dönüştürülür.

Dönüştürücü desteklenen yayınık renkleri, opaklığı ve temel renk dokularını korur. Eski gölgelendiricilerin karmaşık özellikleri glTF görüntüleyicilerde farklı görünebilir. Modelin, malzeme dosyasının ve görselin tek bir GLB’de nasıl birleştiğini görmek için dokulu OBJ örneğini deneyin.

## Model boyutunu ve yönünü eşleştirme

GLB, uzunluk için metreyi ve yukarı yön için Y eksenini kullanır. STL ve OBJ biçimleri koordinatlar için standart bir uzunluk birimi tanımlamaz. **Kaynak birimi** ayarından modeli dışa aktaran yazılımda kullanılan birimi seçin. Örneğin milimetre cinsinden çizilmiş 50 birim genişliğindeki bir STL modeli, GLB’de 0,05 metre genişliğinde olur. STL için varsayılan ayarlar milimetre ve Z ekseni yukarı, OBJ için metre ve Y ekseni yukarıdır.

Kaynak modelde yukarı yön için farklı bir eksen kullanılmışsa **Yukarı eksen** ayarını değiştirin. İndirdiğiniz dosyayı tek başına incelemek için [GLB / glTF Görüntüleyici](../gltf-viewer/) aracında açın. Önce baskı ağını incelemek veya onarmak için [STL Ağ Onarımı](../stl-mesh-repair/) aracını kullanın.
