## Googlebot bu URL'yi tarayabilir mi?

Sitenin `/robots.txt` dosyasındaki kuralları yapıştırın, tam bir URL veya `/shop/item` gibi bir yol girin ve bir tarayıcı adı seçin. Sonuç düzenleme sırasında güncellenir. Kararı belirleyen kuralı bulmak için satır numarasını kullanın. Yeni bir dosya hazırlamak için [robots.txt oluşturucuyu](../robots-txt-generator/) açın.

Test aracı verilen kuralları yola ve sorgu dizesine uygular. `#reviews` gibi parçaları yok sayar. Siteye bağlanmaz, HTTP yanıtlarını kontrol etmez ve dosyanın bu ana makineye ait olduğunu doğrulamaz. Gerçek ortamda şema, ana makine ve bağlantı noktası eşleşmelidir.

## Hangi kural geçerli olur?

Test aracı, büyük/küçük harf ayrımı yapmadan aynı user-agent belirtecine sahip grupları birleştirir. `*` grubunu yalnızca tam eşleşen bir grup yoksa kullanır. Bir tarayıcının tam user-agent dizesi yerine `Googlebot` veya `Bingbot` gibi bir ürün belirtecini test edin. Bazı tarayıcılar takma adlar veya başka yedek gruplar kullanabilir.

Yollarda büyük/küçük harf ayrımı yapılır. Eşleşen en uzun kalıp geçerlidir; eşitlikte `Allow` kazanır. Örneğin `Disallow: /shop/`, `/shop/item` yolunu engeller; ancak `Allow: /shop/public/` tarayıcının `/shop/public/catalog` yolunu ziyaret etmesine izin verir. Boş bir `Disallow:` kısıtlama getirmez.

Yıldız sıfır veya daha fazla karakterle eşleşir. Sondaki dolar işareti bitişi sabitler. Bu nedenle `Disallow: /*.pdf$`, `/guide.pdf` yolunu engeller ama `/guide.pdf?v=2` ile eşleşmez. Test aracı en fazla 500 KiB kabul eder ve `User-agent`, `Allow` ve `Disallow` alanlarını değerlendirir. `Sitemap` gibi diğer alanlar tarama erişimini belirlemez.

## Engellenen bir sayfa aramada yine de görünebilir mi?

Evet. Arama motorları sayfanın URL'sini bağlantılar üzerinden keşfedebilir. robots.txt tarafından engellenen bir tarayıcı genellikle sayfanın `noindex` yönergesini okuyamaz. Gizli içerik için kimlik doğrulama kullanın. Eşleştirme kuralları için [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) ve [Google örneklerine](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) bakın.
