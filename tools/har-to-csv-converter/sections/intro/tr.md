## HAR dosyasını Excel veya Google E-Tablolar'da açın

Tarayıcınızın geliştirici araçlarında Ağ panelini açın. Sayfayı yeniden yükleyin veya ölçmek istediğiniz işlemi tekrarlayın, ardından kaydı HAR dosyası olarak dışa aktarın. Varsa temizlenmiş dışa aktarma seçeneğini kullanın. Dosyayı buraya bırakın, önizlemeyi kontrol edin ve UTF-8 kodlamalı CSV dosyasını indirin. Elektronik tabloya içe aktarırken ayırıcı olarak virgül seçin.

HAR (HTTP Archive), ağ isteklerini iç içe JSON olarak saklar. `log.entries` içindeki her öğe özgün sırasıyla bir CSV satırına dönüşür. Tekrarlanan istekler ve yönlendirmeler ayrı kalır. Sınırlar 20 MiB ve 20000 istektir.

## Yavaş veya büyük istekleri bulun

En yavaş istekleri bulmak için `duration_ms` değerlerini büyükten küçüğe sıralayın. Trafiği karşılaştırmak için her `host` için kaydedilen `transfer_bytes` değerlerini toplayın. Örneğin bir istek 850 ms sürdüyse ve `wait_ms` değeri 700 ise sürenin çoğu yanıtın başlamasını bekleyerek geçmiştir.

- **Zamanlama**. Aşama sütunları milisaniye kullanır. `ssl_ms` içindeki TLS süresi `connect_ms` değerine dahildir. İkisini toplamak bu süreyi iki kez sayar. İstekler çakışabilir, bu yüzden sürelerin toplamı sayfa yükleme süresinden fazla olabilir.
- **Boyut**. `body_bytes` kaydedilen yanıt gövdesinin, `content_bytes` ise kodu çözülmüş içeriğin boyutunu ölçer. Tarayıcı `_transferSize` değerini kaydettiyse `transfer_bytes` kullanılabilir. Eksik ölçümler ve negatif yer tutucu değerler boş bırakılır. Sıfır değişmez.
- **Durum**. 0 durumu, HTTP yanıt durumunun kaydedilmediği anlamına gelir. Bir isteği şelale grafiğinde incelemek için [HAR Ağ Analizörü](../har-analyzer/) aracını kullanın.

## CSV dosyasına dahil edilmeyenler

Dışa aktarma başlıkları, çerezleri, istek ve yanıt gövdelerini, URL kimlik bilgilerini, sorgu dizelerini ve parça tanımlayıcılarını içermez. Ana makine ve yol yalnızca geçerli HTTP ve HTTPS URL'leri için doldurulur. Yollar yine de adlar veya hesap kimlikleri içerebilir. Paylaşmadan önce CSV dosyasını kontrol edin. Başta bulunan kesme işareti, elektronik tablo yazılımının formül olarak yorumlayabileceği metni korur.

Bir kaydı HAR biçiminde paylaşmak için [HAR Dosyası Temizleme](../har-sanitizer/) aracını kullanın. İki sayfa yüklemesini karşılaştırmak için [HAR Dosyalarını Karşılaştır](../har-compare/) aracını kullanın.
