## Hangi Discord mesajlarını dışa aktarabilirim?

[Discord veri paketiniz](https://support.discord.com/hc/tr/articles/360004957991) özel sohbetlerde, grup sohbetlerinde ve sunucu kanallarında **sizin gönderdiğiniz** mesajları içerir. Mesajlarınızı Kullanıcı Ayarları → Veri ve Gizlilik bölümünden isteyin. Başkalarının yanıtları ve sildiğiniz mesajlar arşivde bulunmadığı için sohbetin tamamı yeniden oluşturulamaz.

## Kanalları birleştirme veya tek kanalı dışa aktarma

Kanal klasörlerini birleştirmek için ZIP dosyasını açın. Yalnızca mesajları içeren JSON dosyaları okunur. Tek kanal için o klasördeki `messages.json` dosyasını çıkarıp ayrı açın. `messages.csv` içeren eski paketler zaten CSV biçimindedir ve bu araçta işlenmez.

Sınırlar: ZIP başına veya toplam 512 MiB, mesaj dosyası başına 32 MiB ve 500.000 mesaj.

Her satırda özgün zaman damgası, mesaj kimliği, metin ve ek bağlantıları korunur. Örneğin `Messages/c123456789012345678/messages.json` içindeki bir mesajın `channel_id` sütununda `123456789012345678` görünür. Tek başına açılan JSON dosyasında klasör bilgisi olmadığından bu sütun boş kalır. Bağlantıların süresi dolabilir. Araç, ekleri indirmeden bağlantıları CSV’ye kaydeder.

## Excel’de uzun kimlikleri koruma

**Veri → Metinden/CSV’den** seçeneğini kullanın ve yüklemeden önce iki kimlik sütununun türünü de **Metin** olarak ayarlayın. CSV’yi doğrudan açarsanız Excel 15 basamaktan uzun kimlikleri yuvarlayabilir. UTF-8 dosyasında alanlar virgülle ayrılır ve mesajdaki satır sonları tırnak işaretleriyle korunur. Formül olarak yorumlanabilecek hücrelerin başına tek tırnak eklenir.

[CSV düzenleyicisinde](../csv-editor/) kanala göre filtreleyin. Bir bölümü paylaşmadan önce metinde kişisel bilgi olup olmadığını kontrol edin ve ek bağlantıları gibi [hassas sütunları kaldırın](../csv-column-redactor/).
