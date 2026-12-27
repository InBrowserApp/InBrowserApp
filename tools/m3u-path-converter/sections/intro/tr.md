## Kitaplığı taşıdıktan sonra çalma listesi yollarını düzeltin

M3U çalma listesi dosya konumlarını listeler. Listeyi ve medyayı başka bir cihaza kopyaladığınızda liste artık var olmayan bir sürücü veya klasörü gösterebilir. Listeyi burada açın, yeni oynatıcının kullandığı ayırıcıyı seçin ve UTF-8 `.m3u8` dosyasını kaydetmeden önce değişen yolları kontrol edin. Yeni kopyayı test edene kadar orijinali saklayın.

Örneğin bir Windows listesinde `D:\Audio\Field\Rain.flac` bulunur. Orijinal klasörü `D:\Audio`, yeni klasörü `/mnt/audio` ve ayırıcıyı `/` olarak ayarlayın. Yeni girdi `/mnt/audio/Field/Rain.flac` olur. Klasör adı tamamen eşleşmesi gerektiğinden `D:\AudioBooks` altındaki bir girdi değişmez.

## M3U listesini taşınabilir yapın

Listeyi kitaplığın en üst klasöründe saklamak için yalnızca orijinal klasörü girin. Örnek, eğik çizgilerle `./Field/Rain.flac` olur. Listeyi `Field` klasörünün yanına kaydedin. Oynatıcı göreli yolları listenin konumuna göre çözüyorsa tüm klasör ağacını birlikte taşıyabilirsiniz.

İki klasör alanı da boşken dönüştürücü tüm yerel yollardaki ayırıcıları değiştirir. Yalnızca eğik çizgileri değiştirmek Windows sürücü harfini Linux bağlama noktasına eşlemez. Klasör eşleştirmesi büyük/küçük harfe duyarlıdır ve iki çizgi türünü de ayırıcı sayar. `..` çözülmez ve dosyaların varlığı kontrol edilmez.

## Dosyada neler kalır?

Dönüştürücü yorumları, `#EXTINF` parça bilgilerini, boş satırları, tekrarları ve girdi sırasını korur. `file://` adresleri dahil URL’ler değişmez. HLS akış manifestleri kapsam dışıdır. Parçalar kopyalanmaz, oynatılmaz veya alınmaz.

Eski bir M3U dosyası eski bir karakter kodlaması kullanıyorsa önce [metin kodlama dönüştürücü](/tr/tools/text-encoding-converter/) ile UTF-8 olarak kaydedin. Yeni düzeni kontrol etmek için sonucu [dosya listesi oluşturucu](/tr/tools/file-list-generator/) tarafından üretilen göreli yollarla karşılaştırın.
