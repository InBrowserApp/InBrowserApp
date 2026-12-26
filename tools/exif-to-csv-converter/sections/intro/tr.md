## Fotoğraf meta verilerini hesap tablosuna aktarın

Birkaç orijinal fotoğraf seçin veya birlikte bırakın. Tabloyu inceleyin, GPS koordinatlarını dahil edip etmeyeceğinize karar verin ve UTF-8 CSV dosyasını indirin. Aynı adlı dosyalar dahil her dosya seçim sırasına göre ayrı bir satır alır. Çekimi düzenlemek için Excel veya başka bir hesap tablosunda kamera modeline göre filtreleyin ya da çekim tarihine göre sıralayın.

## CSV dosyasında kamera ayarlarını okuma

Çekim tarihi EXIF `DateTimeOriginal` etiketinden alınır. Kameradaki `2025:04:12 16:30:00` zamanı, saat dilimi değiştirilmeden `2025-04-12 16:30:00` olarak yazılır. Bunun yerine dosya değiştirilme tarihi kullanılmaz.

Pozlama süresi saniye cinsindendir, bu nedenle 1/250 sn enstantane `0.004` olur. f/2.8 ve 50 mm objektifle çekilen fotoğrafın F değeri `2.8`, odak uzaklığı `50` olur. Kamera üreticisi, modeli, objektif, ISO ve bayt cinsinden dosya boyutu ayrı sütunlardadır.

## Bazı hücreler neden boş?

Okunabilir bir görüntüde seçilen etiketlerin bazıları veya tümü bulunmayabilir. Ekran görüntülerinde ve mesajlaşma uygulamalarında EXIF verileri genellikle bulunmaz. Okunamayan bir dosya bozuk veya desteklenmeyen biçimde olabilir. Listeyi orijinallerle karşılaştırabilmeniz için ikisi de CSV dosyasında kalır. Bir dosyayı ayrıntılı incelemek için [EXIF görüntüleyiciyi](../exif-viewer/) kullanın.

Koordinatlar varsayılan olarak dahil edilmez. Yalnızca kaydedilen konumları paylaşmak istiyorsanız etkinleştirin. CSV ondalık derece kullanır, güney ve batı için değerler negatiftir. Paylaşmadan önce dosya adlarını ve çekim zamanlarını da kontrol edin. Fotoğrafların kendi meta verilerini kaldırmak için [görüntü meta verisi temizleyiciyi](../image-metadata-cleaner/) kullanın.
