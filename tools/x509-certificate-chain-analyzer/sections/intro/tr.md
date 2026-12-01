## PEM sertifika zincirini denetleyin

`fullchain.pem` gibi bir PEM sertifika paketi açın veya sertifika bloklarını yapıştırın. Uç sertifikayı ilk sıraya, ara CA sertifikalarını ise düzenleyen sırasına göre arkasına yerleştirin. Elinizde kök sertifika varsa son blok olarak ekleyebilirsiniz. Her sertifikayı kimin düzenlediğini, UTC cinsinden geçerlilik tarihlerini ve imza doğrulama sonucunu görmek için **Zinciri denetle** seçeneğini kullanın.

## Eksik veya eşleşmeyen düzenleyeni bulun

Her sertifika, pakette kendisinden sonra gelen sertifikaya göre denetlenir. Düzenleyen adı sonraki sertifikanın konu adıyla eşleşmiyorsa sıralamayı kontrol edin ve eksik bir ara sertifika olup olmadığına bakın. Adlar eşleştiği halde imza doğrulanamıyorsa aynı adı taşıyan bir düzenleyenin farklı bir anahtarını kullanıyor olabilirsiniz. Analizör, düzenleyenin sertifikasındaki temel kısıtlamaların CA kullanımına izin verip vermediğini, varsa anahtar kullanımı uzantısının sertifika imzalamaya izin verip vermediğini ve zincir uzunluğu sınırını da denetler.

TLS sunucuları genellikle uç sertifikayı ve ara sertifikaları gönderir. Son sertifikayı düzenleyen kuruluşa ait sertifika pakette yoksa bunun sunucunun göndermesi gereken bir ara sertifika mı yoksa istemcilerinizin zaten güvendiği bir kök sertifika mı olduğunu kontrol edin. Kendinden imzalı bir sertifikada doğrulamanın başarılı olması, imzanın sertifikadaki anahtarla eşleştiğini gösterir. Sertifikaya duyulan güven, istemcide yapılandırılan güven köklerine bağlıdır.

## Geçerliliği ve güveni yorumlayın

Geçerlilik aralığı cihazınızın geçerli saatiyle karşılaştırılır. Bu denetimler PEM paketinin içeriğindeki sorunları belirlemenize yardımcı olur. Bir uygulamanın zinciri kabul edip etmeyeceğini istemcinin güven deposu, ana makine adı, sertifikanın amacı, iptal bilgileri ve ek zincir politikaları belirler. Paket tarayıcınızda kalır. Sertifika profilleri için [RFC 5280'e](https://www.rfc-editor.org/rfc/rfc5280.html), açıkça belirtilen bir güven deposuyla yapılan denetimler için [OpenSSL verify belgelerine](https://docs.openssl.org/master/man1/openssl-verify/) bakın.
