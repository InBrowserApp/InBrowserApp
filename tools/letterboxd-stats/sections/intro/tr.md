## Letterboxd istatistiklerinizi nasıl görürsünüz?

[Letterboxd veri ayarlarından](https://letterboxd.com/settings/data/) verilerinizi dışa aktarın. ZIP dosyasını ayıklayın ve ana klasördeki `diary.csv` dosyasını seçin. Dosya tarayıcınızda kalır. Hesabınız olmadan grafikleri denemek için örneği yükleyin.

Tüm ayları görmek için bir yıl seçin. Film izlemediğiniz aylar da gösterilir. Sayıları ve puanları içeren özeti film günlüğünüze kopyalayabilirsiniz. Film adları ve etiketler özette yer almaz.

## İzlemeler nasıl sayılır?

Her kayıt bir izleme sayılır. Cumartesi iki film izleyip pazar günü birini tekrar izlerseniz iki günde toplam üç izleme kaydetmiş olursunuz. Yalnızca `Rewatch` alanında `Yes` yazan kayıtlar tekrar izleme sayılır.

Grafikler `YYYY-MM-DD` biçimindeki `Watched Date` alanını kullanır. Elektronik tablo tarihleri `03/04/21` gibi bir biçime dönüştürdüyse dosyada ayın mı günün mü önce geldiğini seçin. İki basamaklı yıllar 2000–2099 aralığında yorumlanır. Emin değilseniz ZIP içindeki özgün CSV dosyasını açın. 31 Aralık’ta izleyip 2 Ocak’ta kaydettiğiniz film aralık ayına sayılır. `Date` kayıt tarihini, `Year` filmin çıkış yılını gösterir. Geçerli izleme tarihi olmayan kayıtlar toplam izleme sayısına eklenir, gün sayısını artırmaz.

## Ortalama puan nasıl hesaplanır?

Yarım yıldızdan beş yıldıza kadar yarım yıldız aralıklarla verilen puanlar sayılır. 4 yıldız, 3½ yıldız ve puansız bir izleme için iki puanın ortalaması 3,75’tir. Dağılım her puanı kaç kez verdiğinizi gösterir.

`watched.csv` ve `ratings.csv` günlükle aynı izleme geçmişini içermez. Netflix verileriniz için [Netflix İzleme İstatistikleri](../netflix-viewing-stats/) aracını kullanın.
