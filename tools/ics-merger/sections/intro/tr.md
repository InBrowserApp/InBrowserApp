## ICS takvim dosyalarını birleştirme

Google Takvim, Apple Takvim, Outlook veya başka bir takvim uygulamasından bir ya da daha fazla `.ics` dosyası ekleyin. Her dosyadaki kayıt sayısını kontrol edip birleştirilmiş ICS dosyasını indirin. Uygulama ZIP arşivi oluşturduysa önce arşivi açın, ardından içindeki takvim dosyalarını seçin. Örnek dosyaları deneyerek bir etkinliğin yeni sürümünün eski takvim dosyasındaki kopyanın yerini nasıl aldığını görün.

## Etkinlik kopyaları ve güncellemeler nasıl işlenir?

Araç, etkinlikleri benzersiz etkinlik kimliğine (UID) göre eşleştirir. Tekrarlanan etkinliklerde, düzenlenen tekrarın kimliğini de kullanır. En yüksek revizyon numarasına sahip kopya saklanır. Revizyon numaraları aynıysa daha yeni değişiklik zamanı veya zaman damgası esas alınır. Bunlar da aynıysa dosya sırasındaki ilk kopya kalır. Aynı başlığa sahip farklı etkinlikler ayrı tutulabilir. Düzenlenen bir tekrar da bağlı olduğu etkinlik serisinden ayrı tutulur.

## Takvim tarihlerini ve saatlerini koruma

Yeni takvim, tüm gün süren etkinliklerin tarihlerini, yineleme kurallarını, düzenlenen tekrarları, hatırlatıcıları ve saklanan takvim öğelerinin kullandığı gömülü saat dilimi tanımlarını korur. Saklanacak iki kayıt aynı saat dilimi için çakışan tanımlara bağlıysa indirmeden önce çakışan dosyalardan birini kaldırın. Böylece etkinliklerin yerel saatleri değişmez.

## Birleştirilmiş takvimi içe aktarma

Google Takvim’de **Ayarlar → İçe ve Dışa Aktar**, Apple Takvim’de ise **Dosya → İçe Aktar** seçeneğini kullanın. Önce birleştirilmiş takvimi kontrol etmek için dosyayı [ICS Takvim Dosyası Görüntüleyici](../ics-calendar-viewer/) ile açın. Araç yeni dosyayı cihazınızda oluşturur. Kaynak takvimler değişmez.
