## Bir tarih sütunu YYYY-MM-DD biçimine nasıl dönüştürülür?

Elektronik tablonuzdan başlığı olmadan bir tarih sütunu kopyalayın. Buraya yapıştırın, giriş sırasını seçin ve ISO 8601 tarihleri için `YYYY-MM-DD` seçeneğini kullanın. Örneğin gün önce geldiğinde `9/2/2024`, `2024-02-09` olur. Boş satırlar yerinde kalır, böylece sonuçları kaynak sütunun yanına yapıştırabilirsiniz.

Biçimi ve baştaki sıfırları aynen korumak için yapıştırmadan önce hedef hücreleri düz metin olarak ayarlayın. Tarihleri TXT dosyası olarak da indirebilirsiniz. Dönüştürme tarayıcınızda gerçekleşir.

## 03/04/2026 Mart mı, Nisan mı demek?

`DD/MM/YYYY` ile tarih 3 Nisan’dır. `MM/DD/YYYY` ile 4 Mart’tır. Otomatik mod her satırı ayrı kontrol eder ve iki yorum da mümkünse sıra seçmenizi ister. Eğik çizgi tek başına gönderenin hangi düzeni kullandığını göstermez.

Ayırıcı içermeyen sekiz basamak için sırayı açıkça seçin. Örneğin yılın önce geldiği sırada `20240229`, 29 Şubat 2024’tür. Aynı gün 2023’te geçersizdir. Miladi takvimde yıllar `0001` ile `9999` arasındadır. Araç, tarihleri saat dilimleri arasında kaydırmadan yazılı biçimi değiştirir.

## Hangi tarihleri yapıştırabilirim?

Saat içermeyen sayısal tarihler kullanın. `45292` gibi bir değer için [Excel tarih dönüştürücüsünü](../excel-date-converter/) kullanın. 1970’ten bu yana geçen saniye veya milisaniye için [Unix zaman damgası dönüştürücüsünü](../unix-timestamp-converter/) kullanın. Yeni bir tarih aralığı oluşturmak için [tarih listesi oluşturucuyu](../date-list-generator/) deneyin.
