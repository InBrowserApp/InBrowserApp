## Bir Go partisini SGF dosyasından açıp izleyin

Bir `.sgf` dosyası açın veya tek bir Go partisine ait kaydı yapıştırıp **SGF yükle** seçeneğini kullanın. Gezinme düğmeleriyle kayıttaki konumlar arasında geçiş yapın. Bir konumun birden fazla devam yolu varsa izlemek istediğiniz varyantı seçin. Dosyadaki konum taşları, handikap taşları, paslar ve yorumlar korunur.

## Hamleleri, varyantları ve yorumları kaydedin

Yeni kayıt için 9×9, 13×13 veya 19×19 tahta seçin. Sırası gelen renkte bir taş koymak için bir kesişim noktası seçin. Hamle yapmadan sırayı devretmek için **Pas geç** seçeneğini kullanın. Önceki bir konuma dönüp farklı bir hamle yaparak varyant oluşturabilirsiniz. Bir hamleyi açıklamak veya ders için not düşmek isterseniz **Konum yorumu** alanını kullanın. Tüm varyant ağacını kaydetmek için **SGF indir** seçeneğini kullanın veya kaydı bir Go görüntüleyicisine ya da analiz aracına kopyalayın.

## Smart Game Format nedir?

SGF, masa oyunlarının kayıtları için kullanılan bir metin biçimidir. Bir Go kaydında hamleler, tahta dizilimleri, yorumlar ve alternatif devam yolları ağaç yapısında saklanır. Aşağıdaki 9×9 tahta örneğinde siyah merkeze oynar ve beyazın önünde iki devam yolu vardır.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

Düzenleyici dosyaları tarayıcınızda işler. En fazla 25×25 boyutunda kare tahtada, her seferinde bir Go partisiyle çalışır.
