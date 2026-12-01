## UTM etiketli kampanya bağlantısı oluşturun

Hedef URL’yi yapıştırın ve kampanya alanlarını doldurun. Oluşan bağlantıyı bir bültene, reklama veya sosyal medya gönderisine eklemek için **URL’yi kopyala** seçeneğini kullanın. Sorgu parametresi ve URL parçası içeren bir bağlantı görmek için **Örneği kullan** seçeneğini deneyin.

## Kampanya parametrelerini seçin

Google Analytics, ziyaretin kaynağı için `utm_source`, pazarlama ortamı için `utm_medium`, kampanya adı için ise `utm_campaign` kullanılmasını önerir. Bir bülten için sırasıyla `newsletter`, `email` ve `spring_launch` değerlerini kullanabilirsiniz. Raporlarınızda kullanıyorsanız kampanya kimliği veya kaynak platformu ekleyin. Ücretli anahtar kelimeler için `utm_term`, bağlantıları veya reklam öğesi varyantlarını ayırt etmek için `utm_content` kullanın. [Google Analytics kampanya URL’leri kılavuzu](https://support.google.com/analytics/answer/10917952)

## Mevcut sorgu parametrelerini ve URL parçalarını koruyun

Araç, bir alanı doldurduğunuzda ilgili UTM etiketini değiştirir. Boş bıraktığınız alanlar için mevcut etiketleri korur. Örneğin, `?category=shoes#featured` ile biten bir URL’ye kampanya etiketleri eklenirken kategori ve URL parçası korunur. Boşluklar ve ASCII dışındaki karakterler sonuçta URL biçimine uygun olarak kodlanır.

## Kampanya adlarını tutarlı tutun

Analytics, `Newsletter` ve `newsletter` değerlerini ayrı ayrı raporlayabilir. Tüm bağlantılarda aynı yazımı ve büyük-küçük harf kullanımını koruyun. Aynı kampanyadaki yerleşimleri karşılaştırmak için kampanya adını sabit tutup içerik değerini değiştirin. Örneğin, `header_button` ve `footer_link` kullanabilirsiniz.
