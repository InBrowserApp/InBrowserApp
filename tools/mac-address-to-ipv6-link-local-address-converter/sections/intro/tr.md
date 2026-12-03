## IPv6 link-local adresi nedir?

Aynı ağ bağlantısındaki cihazlar, komşu keşfi gibi işlemlerde IPv6 link-local adreslerini kullanır. Bu adresler `fe80::/10` aralığındadır ve yönlendiriciler bu trafiği aynı bağlantıda tutar. Bu araç, [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A) belgesindeki Değiştirilmiş EUI-64 yöntemiyle 48 bitlik bir MAC adresinden olası bir link-local adres türetir.

### Ne zaman kullanılır

Bir adresin karşılığını görmek için **Tek adres** modunu seçin. Cihaz listenizi dönüştürüp sonuçları bir elektronik tabloya aktarmak için **Toplu** modu kullanın. Cihazın gerçekte kullandığı adresi ağ ayarlarından kontrol edin. Cihazlar elle atanmış bir adres veya [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html) belgesinde açıklananlar gibi farklı bir arayüz tanımlayıcısı kullanabilir.

### EUI-64 eşlemesi nasıl çalışır

1. MAC adresini 48 bitlik biçime getirin.
2. İlk bayttaki `U/L bit` değerini ters çevirin.
3. Ortaya `ff:fe` ekleyerek 64 bitlik arayüz tanımlayıcısı oluşturun.
4. Link-local adresi oluşturmak için arayüz tanımlayıcısını `fe80::` sonuna ekleyin.

### Desteklenen giriş biçimleri

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Toplu dönüştürme ve CSV dışa aktarma

**Toplu** modu seçin ve her satıra bir MAC adresi yapıştırın. Örneğin `00:11:22:33:44:55` adresi `fe80::211:22ff:fe33:4455`, `AA-BB-CC-DD-EE-FF` adresi ise `fe80::a8bb:ccff:fedd:eeff` olur. Desteklenen MAC biçimlerini aynı listede birlikte kullanabilirsiniz.

Her sonuçta girişteki satır numarası ve MAC adresi korunur. Yinelenen adresler de ayrı satırlarda kalır. Araç boş satırları atlar ve geçersiz satırları işaretler, böylece bunları listede düzeltebilirsiniz. **CSV indir** düğmesi, başarıyla dönüştürülen satırları giriş sırasıyla `line`, `mac_address` ve `ipv6_link_local` sütunlarına aktarır. Dönüştürme ve dışa aktarma tarayıcıda yapılır.

### İsteğe bağlı arayüz soneki

Yerel bir komut ağ bağlantısını seçmek için bir bölge tanımlayıcısı gerektiriyorsa `eth0` veya `en0` gibi bir arayüz adı girin. Araç, tek sonucun veya listedeki her sonucun sonuna `%` işaretiyle birlikte arayüz adını ekler. Soneksiz IPv6 adresleri için alanı boş bırakın.
