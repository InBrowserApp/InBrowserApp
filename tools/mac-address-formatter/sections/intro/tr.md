## MAC adreslerini biçimler arasında dönüştürün

Her satıra bir 48 bitlik MAC adresi yapıştırın. Satırlarda farklı biçimler kullanabilirsiniz. Bir çıktı biçimi seçin ve gerekirse küçük harfe geçin. Biçimlendirilmiş sütunu bir hesap tablosuna kopyalayın veya metin dosyası olarak indirin. Liste tarayıcınızda kalır.

Örneğin Windows envanter dışa aktarımında `00-00-5E-00-53-AB` görünebilir; bir Cisco anahtarı ise aynı adresi `0000.5e00.53ab` olarak listeler. İki listeyi karşılaştırmak için aynı biçime dönüştürün ve [liste karşılaştırma aracını](../list-comparer/) kullanın.

## Aynı adresi yazmanın dört yolu

- **İki nokta üst üste** altı baytı ayırır: `00:00:5E:00:53:AB`.
- **Tireler** de baytları ayırır: `00-00-5E-00-53-AB`.
- **Cisco noktaları** dörder basamaklı üç grubu ayırır: `0000.5E00.53AB`.
- **Ayraçsız onaltılık gösterim** 12 basamağın tümünü kullanır: `00005E0053AB`.

Ayraçları veya harflerin büyüklüğünü değiştirmek 48 bitin hiçbirini değiştirmez. Baştaki sıfırlar, yinelenen adresler ve boş olmayan satırların sırası korunur. Sayıların otomatik dönüştürülmesini önlemek için yapıştırmadan önce hesap tablosu hücrelerini metin olarak biçimlendirin.

## Bir satır neden geçersiz olur?

`0–9` rakamlarını ve `A–F` veya `a–f` harflerini kullanın. Eksik sıfırları, karışık ayraçları veya fazladan sütunları kontrol edin. Üretici öneki veya 64 bitlik bir tanımlayıcı, 48 bitlik tam bir adres değildir. Dışa aktarmadan önce ilk geçersiz satırı seçip düzeltin. Her seferinde en fazla 5.000 adres ve 100.000 karakter kullanılabilir.

Araç yalnızca sözdizimini kontrol eder. Cihazın sahipliğini doğrulamaz veya ağ ayarlarını değiştirmez. Kayıtlı bir öneki kontrol etmek için [MAC adresi sorgulama](../mac-address-lookup/) aracını kullanın.
