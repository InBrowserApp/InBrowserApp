## Audacity etiketlerini bölüm zaman damgalarına dönüştürün

Audacity içinde bir etiket parçasını standart TXT dosyası olarak dışa aktarın. Burada açın veya satırları yapıştırın. Dönüştürücü biçimi ilk boş olmayan satırdan belirler ve sırayı korur. Her şey tarayıcınızda çalışır.

[Standart Audacity etiket dosyasında](https://manual.audacityteam.org/man/importing_and_exporting_labels.html) sekmeler başlangıç saniyesini, bitiş saniyesini ve isteğe bağlı metni ayırır. Nokta etiketinde zamanlar eşittir. Bölgede bitiş daha sonradır. Aşağıdaki bölge 65.25 saniyede başlar.

```text
65.250000	80.500000	Kayıt ipuçları
```

Sonuç `01:05.25–01:20.5 Kayıt ipuçları` olur. Açıklama için `01:05 Kayıt ipuçları` elde etmek üzere tam saniye başlangıçlarını seçin. Bu işlem bitişi kaldırır ve başlangıcı aşağı yuvarlar. Kesin zamanlama için özgün dosyayı saklayın.

## Zaman damgalarını Audacity içine aktarın

Her satıra `00:00 Hoş geldiniz` veya `1:02:03 Sorular` gibi bir kayıt yapıştırın. Bölge için iki zamanı boşluksuz kısa çizgi veya en çizgisiyle birleştirin. En fazla altı ondalık basamak kullanın. TXT dosyasını indirip Audacity içinde etiket olarak içe aktarın. Bölüm başlangıçları nokta etiketi olur.

Sütunlar arasında gerçek sekmeler kullanın. Frekans satırları olmayan standart dışa aktarımları kullanın. Ses dosyaları, proje dosyaları ve SRT altyazı blokları bu biçime dahil değildir.

## Bölümleri yayınlamadan önce

[YouTube bölümleri](https://support.google.com/youtube/answer/9884579) için `00:00` ile başlayın, artan sırayla en az üç zaman damgası ekleyin ve sonuncusu dahil her bölüme en az on saniye ayırın. Sonu videonun süresine göre kontrol edin. Podcast notları ve JSON için bölüm başlangıçlarını [Podcast Bölüm Oluşturucuya](/tr/tools/podcast-chapter-generator/) gönderin.
