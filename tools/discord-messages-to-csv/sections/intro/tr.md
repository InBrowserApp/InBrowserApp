## Discord mesajlarını elektronik tabloya aktarma

Discord'un **Veri ve Gizlilik** ayarlarından verilerinizi mesajları dahil ederek isteyin. Discord e-postasındaki ZIP dosyasını indirin. [Discord rehberi](https://support.discord.com/hc/tr/articles/360004957991) isteği ve klasörleri açıklar. ZIP dosyasını seçin veya bir kanalın `messages.json` dosyasını açın. Önizlemeyi kontrol edip UTF-8 CSV dosyasını indirin. Dosyalar tarayıcıda okunur; dönüştürücü Discord'a giriş yapmaz veya ek bağlantılarını açmaz.

## Her CSV satırının içeriği

Paket, sunucularda, gruplarda ve direkt mesajlarda gönderdiğiniz mesajları içerir; silinmiş mesajları veya başkalarının yanıtlarını içermez. Zaman damgaları, metin ve satır sonları korunur; ek bağlantılarının süresi dolabilir. `Messages/c123456789012345678/messages.json` dosyası `123456789012345678` kanal kimliğini sağlar; tek JSON dosyasında bu alan boş kalır. Yuvarlamayı önlemek için iki kimlik sütununu Excel veya Google Sheets’e **metin** olarak aktarın. Formül karakterleriyle başlayan hücreler kesme işaretiyle korunur.

## Sınırlar ve gizlilik

Güncel JSON biçimini kullanın; yalnızca CSV dökümleri içeren eski paketler desteklenmez. Sınırlar: ZIP başına veya toplam 512 MiB, mesaj dosyası başına 32 MiB ve 500.000 mesaj. CSV özel konuşmalar ve bağlantılar içerebilir. Paylaşmadan önce [CSV düzenleyicide](../csv-editor/) inceleyin veya [sütunları gizleyin](../csv-column-redactor/).
