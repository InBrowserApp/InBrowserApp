## Instagram mesajları CSV'ye nasıl aktarılır?

Hesaplar Merkezi'nde **Bilgilerin ve izinlerin** bölümünü açın ve istediğiniz Instagram profili için cihazınıza dışa aktarım isteyin. Mesajları seçin, tarih aralığını kontrol edin ve **JSON** seçin. HTML indirmesi burada dönüştürülemez.

ZIP dosyasını açın veya çıkarıp bir sohbete ait numaralı dosyaları birlikte seçin. `messages/inbox/alex_123/message_1.json` gibi bir yol arayın. Varsa `message_2.json` ve sonraki parçaları dahil edin. Yinelenen mesajlar korunduğu için çakışan dışa aktarımlardan kaçının.

## Her satır ne içerir?

Her mesaj bir satır olur. Örneğin `1704067200000` değerindeki `timestamp_ms`, `2024-01-01T00:00:00.000Z` olur. Zaman sırasıyla okumak için UTC sütununu sıralayın. Aynı başlıklı sohbetleri ayırmak için sohbete veya kaynak dosyaya göre filtreleyin.

Bir fotoğrafın mesajı boş olabilir ve medya sütununda bir yolu bulunabilir. Paylaşılan bağlantılar ve medya yolları metin olarak kalır. Dosyaların kendisi için özgün arşivi saklayın. Kullanılabilir göndereni veya zaman damgası olmayan kayıtlar ayrı sayılır. Dönüştürücü silinen mesajları geri getiremez.

## Paylaşmadan önce önizlemeyi kontrol edin

Bazı dışa aktarımlar UTF-8 baytlarını Latin-1 karakterleri olarak saklar. `café` yerine `cafÃ©` görüyorsanız metin düzeltmeyi açın. Özgün dizeleri korumak için kapalı bırakın. UTF-8 CSV alanları tırnak içine alır ve olası elektronik tablo formüllerinin önüne kesme işareti ekler.

Dönüştürme yerel olarak yapılır. Paylaşmadan önce özel bilgileri [CSV sütun gizleyiciyle](../csv-column-redactor/) kaldırın. Takip ettiğiniz hesapları karşılaştırmak için [Instagram takipçi kontrol aracını](../instagram-followers-checker/) kullanın.
