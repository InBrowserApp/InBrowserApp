## JSON dosyasını daha küçük dosyalara bölün

Toplu içe aktarma için **Kayıt sayısı**, yükleme sınırları için **Dosya boyutu** seçin. Dosyayı seçin, sınırı belirleyin ve ZIP dosyasını indirin. Arşivi çıkarın ve numaralı parçaları sırayla içe aktarın. İşlem tarayıcınızda kalır. Her parça tek başına geçerlidir.

JSON dosyası en üst düzeyde bir dizi içermelidir. Dosya başına iki kayıtla `[1, 2, 3]`, `[1,2]` ve `[3]` olur. 2.500 kayıt ve 1.000 sınırı için üç dosyada **1.000**, **1.000** ve **500** kayıt bulunur. İç içe diziler ve nesneler üst kayıtlarıyla kalır. `9007199254740993` gibi büyük kimliklerin tüm basamakları korunur.

## JSON dizileri ve JSON Lines

Dizi için `.json` uzantısını kullanın. `.jsonl` veya `.ndjson` için her satıra eksiksiz bir JSON değeri koyun. Boş satırlar atlanır. Her çıktı giriş biçimini korur. Önce biçimi değiştirmek için [JSON ve JSONL dönüştürücüyü](/tr/tools/json-jsonl-converter/) kullanın.

## Boyut sınırı nasıl çalışır?

Bir KB 1.000 bayt, bir MB 1.000.000 bayttır. Sınır, dizi köşeli parantezlerini ve virgüllerini veya her JSON Lines kaydından sonraki satır sonunu içerir. Çıkarılan her dosyaya uygulanır. Bir karakter birkaç UTF-8 baytı kaplayabilir. Tek bir kayıt sığmıyorsa sınırı artırın.

En fazla **100 MiB** boyutunda UTF-8 dosyası kullanın. Bir ZIP en fazla **2.000 dosya** içerebilir. Daha fazla parça gerekirse dosya başına kayıt sayısını veya boyutu artırın. Dizileri yeniden birleştirmek için dosya ve boyut sınırları dahilinde [JSON Dosyalarını Birleştir](/tr/tools/merge-json-files/) aracını kullanın.
