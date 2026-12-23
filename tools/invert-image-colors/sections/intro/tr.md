## Görüntü renkleri nasıl tersine çevrilir?

Hareketsiz bir PNG, JPEG veya WebP seçin, buraya bırakın veya panodan bir görüntü yapıştırın. Orijinali negatifle karşılaştırın, ardından tersine çevrilmiş PNG’yi özgün piksel boyutlarında indirin. İşlem tarayıcınızda kalır.

Koyu bir ekran görüntüsünü açık renkli çıktıya dönüştürmek, siyah beyaz çizgi resmini tersine çevirmek veya taranmış siyah beyaz negatifi önizlemek için kullanın. Tüm renkler değişir. Yalnızca bir rengi ayarlamak için [görüntü renk değiştiriciyi](/tr/tools/image-color-replacer/) kullanın.

## Her piksele ne olur?

Kırmızı, yeşil ve mavi kanalların her biri için 8 bitlik değeri 255’ten çıkarın. Siyah beyaz, kırmızı camgöbeği olur ve `RGB(32, 100, 220)` değeri `RGB(223, 155, 35)` olur. Görüntünün yönü değişmez.

Opaklık aynı kalır. Tamamen saydam alanlar görünmez kalır. Tarayıcının renk dönüşümü ve yarı saydam kenarlardaki yuvarlama RGB değerlerini biraz değiştirebilir. PNG işlenmiş pikselleri içerir. Özgün kamera meta verileri kopyalanmaz.

## Film negatifini pozitife çevirebilir miyim?

Tek renkli taramayı tersine çevirmek pozitif görüntü verir. Renkli filmlerde genellikle basit tersine çevirmenin düzeltemediği turuncu bir maske vardır. Siyahları solmuş tek renkli tarama için tersine çevirdikten sonra [parlaklık ve kontrastı](/tr/tools/image-brightness-contrast/) ayarlayın.

Kenar başına 8192 pikseli aşmayan, en fazla 64 MiB ve 12 megapiksellik dosyalar kullanın. Daha büyük dosyalar için önce [görüntüyü yeniden boyutlandırın](/tr/tools/image-resizer/).
