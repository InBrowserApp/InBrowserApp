## Netflix izleme geçmişinizi indirme

Netflix hesabınızı tarayıcıda açın. Profiller altında analiz etmek istediğiniz profili seçip İzleme geçmişini açın. En alta kaydırıp Tümünü İndir seçeneğini belirleyin. Menü adları farklıysa [Netflix talimatlarını](https://help.netflix.com/tr/node/101917) izleyin. Oluşan CSV dosyasını burada açın. Dosyanın adı genellikle `NetflixViewingHistory.csv` olur. Hesap bağlantısı gerekmez.

Başlık satırı, başlık ve tarih sırasını içeren tek profillik dosyayı kullanın. `ViewingActivity.csv` adlı daha büyük hesap verisi dışa aktarımının düzeni farklıdır. Aynı anda bir dosya açın. Analiz yerel olarak çalışır ve raporu temizlemek onu sayfadan kaldırır.

## İzleme yılınızı inceleme

Yıllık sayıları karşılaştırın veya aylık döküm için bir yıl seçin. Yoğun bir tarihi genişleterek o güne ait en fazla on girdiyi görün. Özet en yoğun beş tarihi içerir ve eşitlikte en yeni tarih önce gelir. Özet kopyalanırken başlıklar dahil edilmez.

Cuma günü üç bölüm ve cumartesi bir film varsa dört girdi, iki etkin gün ve iki günlük seri oluşur. Tekrarlanan satır bir girdi ekler ama yeni bir başlık veya gün eklemez. Başlıklar çevresindeki boşluklar kırpıldıktan sonra bütünüyle karşılaştırılır. Dosyada süre bulunmadığından izlenen saatleri veya bir filmin bitirilip bitirilmediğini gösteremez.

## Tarihler ve seriler

En uzun seri, en az bir girdi bulunan ardışık takvim günlerini sayar. Tüm yıllar seçildiğinde yılbaşını aşabilir. Bir yıl seçmek seriyi o yılla sınırlar.

`03/04/24` hem 4 Mart hem 3 Nisan anlamına gelebiliyorsa ve dosyanın geri kalanı sırayı belirlemiyorsa önce ay veya önce gün seçin. İki basamaklı yıllar 2000–2099 olarak okunur. Düzenlenmiş dışa aktarımlarda tarihleri standartlaştırmak için [tarih biçimi dönüştürücüyü](/tr/tools/date-format-converter/), sütunları incelemek için [CSV düzenleyicisini](/tr/tools/csv-editor/) kullanın.
