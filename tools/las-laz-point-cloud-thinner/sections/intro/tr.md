## LAS veya LAZ nokta bulutunu açma

LiDAR ölçümünden, drone uçuşundan veya 3B taramadan alınan bir `.las` ya da `.laz` dosyası açın. LAZ, LAS biçiminin sıkıştırılmış hâlidir. Seyreltme başlamadan önce özgün nokta sayısını görebilirsiniz. İki yöntemi aynı nokta bulutunda denemek için arazi örneğini açın.

## Nokta sayısını azaltma yöntemi seçme

**Her N’inci noktayı tut** yöntemi noktaları dosyada kayıtlı sıraya göre örnekler. 4 girerseniz ilk nokta ve ardından her dördüncü nokta tutulur. Analiz veya görselleştirme için daha küçük bir nokta bulutu hazırlarken kaç nokta kalacağını öngörmeyi kolaylaştırır.

**Voksel başına bir nokta tut** yöntemi noktaları üç boyutlu bir ızgaraya böler. Nokta içeren her küpte kayıt sırasındaki ilk nokta tutulur. Voksel boyutu büyüdükçe yoğun alanlardan daha fazla nokta kaldırılır. Boyutu dosyanın koordinat biriminde girin. Örneğin kaynak koordinatlar metre cinsindeyse 1 değerindeki voksel boyutu, kenar uzunluğu bir metre olan bir küpü ifade eder.

## Seyreltilen nokta bulutunu LAS olarak dışa aktarma

Tutulan ve kaldırılan nokta sayılarını karşılaştırıp sonucu sıkıştırılmamış bir `.las` dosyası olarak indirin. Seçilen noktaların özgün koordinatları, sınıflandırmaları, yansıma yoğunluğu, varsa renkleri ve ek öznitelikleri korunur. Kaynak koordinat referans sistemi varsa korunur. Nokta sayıları ve koordinat sınırları yeniden hesaplanır. Çıktıdaki LAS dosyası sıkıştırılmış kaynak LAZ dosyasından daha büyük olabilir.

## Desteklenen LAS ve LAZ dosyaları

Araç, nokta biçimleri 0–3 ve 6–8 olan LAS 1.0–1.4 dosyalarını destekler. Dalga biçimi içeren nokta biçimleri, bu verileri işleyebilen bir iş akışı gerektirir. Dosyanız LASzip uyumluluk modunu kullanıyorsa önce asıl LAS nokta biçiminde dışa aktarın. Seyreltme cihazınızda yapılır. Büyük nokta bulutlarının işlenmesi daha uzun sürer. İşlemi istediğiniz zaman iptal edip örnekleme ayarlarını değiştirebilirsiniz.
