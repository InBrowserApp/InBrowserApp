## X gönderilerinizi CSV olarak dışa aktarma

X (eski adıyla Twitter) hesap ayarlarından verilerinizin bir kopyasını isteyin. İndirme hazır olduğunda ZIP dosyasını cihazınızda çıkarın ve `data` klasörünü açın. `tweets.js` veya eski `tweet.js` dosyasını seçin. `tweets-part1.js` gibi dosyalar da varsa birlikte seçin.

En fazla on gönderiyi önizleyip tam CSV dosyasını indirin. Yalnızca seçilen gönderi dosyaları okunur. Dönüştürücü parolanıza, doğrudan mesajlarınıza veya medya klasörüne ihtiyaç duymaz. Arşiv atamasındaki JSON'u JavaScript'i çalıştırmadan okur.

## Her satır ne içerir?

Okunabilir her gönderi bir satır olur. İlk sütunlar UTC saatini, arşivlenmiş metni, beğenileri ve yeniden gönderileri gösterir. Örneğin 80 ve 20 geçerli gönderi içeren iki dosya, başlığa ek olarak **100 satır** oluşturur. Satırlar önce dosya seçim sırasını, sonra arşiv sırasını izler. Yinelenen gönderiler korunur.

CSV ayrıca varsa gönderi kimliği ve bağlantısı, dil, yanıt ayrıntıları, hashtag'ler ve genişletilmiş web bağlantılarını içerir. Sayılar dışa aktarım tarihini yansıtır. Metindeki kısa bağlantılar arşivlendiği gibi kalır. Medya dosyaları ve ayrı uzun gönderi dosyaları dahil edilmez. Kullanılabilir kimliği veya metin alanı olmayan kayıtlar atlanan olarak sayılır.

## Excel'de uzun kimlikleri koruma

UTF-8 dosyasını virgülle ayrılmış veri olarak içe aktarın. Yüklemeden önce gönderi ve yanıt kimliği sütunlarını **Metin** olarak ayarlayın. Dosyayı doğrudan açmak uzun sayıları yuvarlayabilir. Elektronik tablo formülü başlatabilecek alanlara koruyucu kesme işareti eklenebilir.

Paylaşmadan önce satırları filtrelemek için [CSV Düzenleyiciyi](../csv-editor/), hassas sütunları kaldırmak için [CSV Sütun Gizleyiciyi](../csv-column-redactor/) kullanın. Gönderi metnindeki kişisel bilgileri de kontrol edin.
