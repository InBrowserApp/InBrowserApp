## DMARC TXT kaydı oluşturun

E-posta iletilerinizin Kimden (From) alanında kullandığınız alan adını girin, bir politika seçin ve toplu raporların gönderileceği e-posta adreslerini ekleyin. Siz düzenledikçe araç DNS kaydını günceller. DNS sağlayıcınızda bir TXT kaydı açıp adı ve değeri ayrı alanlara kopyalayın. `example.com` için tam kayıt adı `_dmarc.example.com` olur. Sağlayıcınız bölge adını otomatik ekliyorsa bu son eki yazmayın. Örneğin, `_dmarc.news.example.com` kaydının `example.com` bölgesindeki göreli adı `_dmarc.news` olur. Yayımlanmış bir DMARC kaydınız varsa mevcut kaydı güncelleyin.

## DMARC politikası seçin

Hangi gönderenlerin DMARC denetiminden geçtiğini görmek için `p=none` ile başlayın. Toplu rapor adresi eklediğinizde kayda `rua` etiketi eklenir. Bu örnek, iletilerin karantinaya alınmasını veya reddedilmesini istemeden rapor talep eder.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Raporları inceleyin ve meşru gönderenlerin alan adı uyumu sağlayarak SPF veya DKIM denetiminden geçtiğini doğrulayın. `p=quarantine`, alıcılardan denetimden geçemeyen iletileri şüpheli olarak değerlendirmelerini ister. `p=reject`, bu iletilerin reddedilmesini ister ve genellikle gönderimin sıkı şekilde denetlendiği alan adları için uygundur. Bu politikaya ancak meşru iletiler alan adı uyumu sağlayan bir DKIM imzası taşıdığında geçin. Alıcılar kendi teslimat politikalarını uygular. Gelişmiş ayarlarda alt alan adları için ayrı bir politika belirleyebilir veya DKIM ya da SPF uyumu için alan adlarının birebir eşleşmesini zorunlu kılabilirsiniz.

## Kaydı yayımlayın ve doğrulayın

TXT kaydını DNS sağlayıcınızda kaydedin. Değişiklik yayıldığında tam kayıt adını kullanarak DNS sorgusu yapın. Sağlayıcınız her metin dizesi için 255 bayt sınırı koyuyorsa daha uzun bir değeri aynı TXT kaydı içinde tırnak içine alınmış birden çok dizeye bölün. Toplu rapor adresi başka bir kuruluşun alan adındaysa alıcı alan adının raporları kabul etmek için yetki vermesi gerekebilir. Araç kaydı tarayıcınızda oluşturur. Yayımlama, DNS doğrulaması ve rapor alımı DNS ve e-posta sağlayıcılarınız üzerinden gerçekleşir. Ayrıntılar için [DMARC politikası hakkında RFC 9989'a](https://www.rfc-editor.org/rfc/rfc9989.html) ve [toplu raporlama hakkında RFC 9990'a](https://www.rfc-editor.org/rfc/rfc9990.html) bakın.
