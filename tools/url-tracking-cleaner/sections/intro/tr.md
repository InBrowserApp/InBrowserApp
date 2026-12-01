## Bağlantıdan izleme parametreleri nasıl kaldırılır?

Bir HTTP veya HTTPS adresini **Temizlenecek bağlantılar** alanına yapıştırın. Birden fazla URL’yi temizlemek için her satıra bir tane yazın. Sonuç yazarken güncellenir ve kaldırılan parametrelerin sayısını ve adlarını gösterir. Listeyi kopyalamak için **Sonucu kopyala** seçeneğini seçin. Araç bağlantıları açmadan metni tarayıcınızda düzenler.

## Hangi izleme parametreleri kaldırılır?

Araç `utm_source` ve `utm_campaign` gibi yaygın kampanya etiketlerini, `fbclid` ve `gclid` gibi reklam tıklama kimliklerini ve YouTube, Instagram, Spotify ve Bilibili gibi sitelerdeki bazı paylaşım tanımlayıcılarını kaldırır. Örneğin `https://example.com/search?q=coffee&utm_source=newsletter#results`, `https://example.com/search?q=coffee#results` olur. Arama terimi ve parça aynı sonuçları göstermeye devam eder.

## Temizlenen URL’de neler kalır?

Araç yolu, parçayı ve korunan sorgu parametrelerinin yazımını, kodlamasını ve sırasını korur. Buna YouTube zaman damgaları ve bilinmeyen site parametreleri de dahildir. `X-Amz-Signature` veya `sig` gibi yaygın imza alanları içeren URL’ler değiştirilmez; sorguyu değiştirmek erişimi bozabilir. Desteklenmeyen adresler ve boş olmayan diğer satırlar da girildiği gibi kalır.
