## Fotoğrafları çekim tarihine göre düzenleyin

Bir veya daha fazla kameradan JPEG, HEIC, PNG ya da TIFF fotoğrafları seçin. Tarih biçimini seçin, önerilen dosya adlarını kontrol edin ve ZIP dosyasını indirin. Fotoğrafları çekim sırasıyla görmek için arşivi yeni bir klasöre çıkarın ve dosya adına göre sıralayın. Orijinal dosyalarınız yerinde kalır.

Örneğin 5 Mart 2024 tarihinde 14:07:09 saatinde çekilen `IMG_4081.JPG` adlı fotoğraf `2024-03-05_14-07-09.JPG` olur. `2024-03-05_14-07-09_IMG_4081.JPG` elde etmek için orijinal adı koruyun. Birden fazla çekim aynı adı alacaksa araç seçim sırasına göre `_002`, `_003` ve devamını ekler. Çıkarma işlemi için uzun adlar kısaltılabilir ve güvenli olmayan karakterler değiştirilebilir.

## Bazı fotoğraflar neden atlanır

Araç EXIF `DateTimeOriginal` etiketini kameranın kaydettiği gibi, saat dilimi dönüşümü yapmadan okur. Koleksiyonları birleştirmeden önce kamera saatlerinin uyumlu olduğunu kontrol edin. Bir dosyanın değiştirilme tarihi kopyalama veya düzenleme sırasında değişebilir, bu yüzden onun yerine kullanılmaz.

Ekran görüntülerinde, düzenlenmiş görsellerde ve mesajlaşma uygulamalarından gelen fotoğraflarda tam çekim zamanı çoğu zaman bulunmaz. Dosyayı [EXIF görüntüleyicide](/tr/tools/exif-viewer/) kontrol edin veya tarihi olmayan dosyaları numaralandırmak için [toplu dosya yeniden adlandırma aracını](/tr/tools/batch-file-renamer/) kullanın.

ZIP, konum verileri dahil orijinal dosya içeriklerini barındırır. Bu bilgileri paylaşmadan önce kaldırmak isterseniz yeniden adlandırılmış kopyalarda [görsel meta veri temizleyicisini](/tr/tools/image-metadata-cleaner/) kullanın.
