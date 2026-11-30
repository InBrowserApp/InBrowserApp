## Klasördeki Markdown bağlantıları nasıl denetlenir?

Markdown dosyalarını ve bağlantı verilen kaynakları içeren depo veya dokümantasyon klasörünü seçin. Araç, referans biçimindeki bağlantılar ve aynı dosyadaki başlık bağlantıları dahil olmak üzere Markdown bağlantılarını ve görsellerini tarar. Bağlantıyı bulup düzeltmek için her sorunun yanında gösterilen kaynak dosyayı açın. Seçtiğiniz dosyalar tarayıcınızda okunur.

## Göreli yollar ve başlık bağlantıları nasıl çalışır?

`../images/logo.png` gibi bir yol, bağlantının bulunduğu Markdown dosyasının klasörüne göre çözümlenir. / ile başlayan bir yol, GitHub depo bağlantısı kurallarına göre seçilen klasörden başlar. Araç, Markdown dosyalarına giden bağlantılarda GitHub biçimindeki başlık hedeflerini ve yinelenen başlıklara eklenen son ekleri denetler. Harici URL’ler atlanır. Diğer türdeki dosyalara giden bağlantılarda dosyanın varlığı kontrol edilir.

## Bozuk Markdown bağlantıları nasıl düzeltilir?

Dosya ve klasör adlarının yazımını ve büyük-küçük harflerini kontrol edin. Bağlantı hedefindeki boşluklar için `%20` kullanın. Başlık bulunamadıysa `#` işaretinden sonraki bölümü hedef Markdown dosyasındaki başlıkla karşılaştırın. Bağlantı seçilen klasörün dışına gidiyorsa hedefi içeren proje kök klasörünü seçip yeniden denetleyin.
