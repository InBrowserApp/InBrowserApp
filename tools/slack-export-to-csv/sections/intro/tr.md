## Slack kanallarını tek elektronik tabloda birleştirin

`general/2024-01-01.json` gibi günlük JSON dosyalarını birleştirmek için Slack çalışma alanı dışa aktarım ZIP dosyasını açın. Klasör sohbeti belirler. Doğrudan mesaj klasöründe bir kimlik görünebilir. Yalnızca dışa aktarıma dahil edilen sohbetler kullanılabilir.

Günlük JSON dosyalarını birlikte de seçebilirsiniz. Gönderen adlarını bulmak için aynı çalışma alanından `users.json` veya `org_users.json` dosyasını ekleyin. Klasör olmadan kanal sütunu, varsa mesajın kanal kimliğini kullanır; yoksa boş kalır. Eşleşen profil yoksa gönderen kimliğini kontrol edin.

## İleti dizisindeki yanıtları bulun

Her satır bir mesajı temsil eder. Kanala göre filtreleyin ve yanıtın `thread_ts` değerini ana mesajın `ts` değeriyle karşılaştırın. Örneğin `thread_ts` değeri `1704067200.000100` olan yanıt, aynı kanalda bu zaman damgasına sahip mesaja aittir. Tüm rakamları korumak için iki sütunu da Excel'e metin olarak aktarın. Okunabilir saat sütunu UTC kullanır.

CSV, Slack bahsetme kodları dahil dışa aktarılan metni ve varsa dosya adlarını korur. Bot gönderileri ve dosya paylaşımları dahildir. Yönetim olayları, düzenleme ve silme kayıtları, desteklenmeyen alt türler ve hatalı kayıtlar atlanan olarak sayılır. Zengin düzenler ve tepkiler yeniden oluşturulmaz. Satırlar dosya sırasını izler. Çakışan dosyalar mesajları yineleyebilir.

## CSV'yi paylaşmadan önce

Dönüştürme yerel olarak yapılır. Bağlantılar ve ekler açılmaz. UTF-8 CSV, olası elektronik tablo formüllerinin önüne kesme işareti ekler. Mesaj metnindeki özel bilgileri kontrol edin ve kimlikleri kaldırmak için [CSV sütun gizleyiciyi](../csv-column-redactor/) kullanın. Diğer JSON yapıları için [JSON CSV dönüştürücüyü](../json-to-csv-converter/) deneyin.
