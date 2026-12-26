## URL sütunundan alan adlarını çıkarın

Bir hesap tablosundan, yer imi listesinden veya rapordan her satıra bir web adresi yapıştırın. Araç protokolü, giriş bilgilerini, bağlantı noktasını, yolu, sorguyu ve parçayı kaldırır. Her alan adının ilk geçtiği yeri kaynak sırasıyla korur. Sonuçları yeni bir sütuna kopyalayın veya düz metin dosyası indirin.

Örneğin `https://shop.example.co.uk/cart?id=42` ve `www.example.co.uk` tek sonuç verir: `example.co.uk`. Alt alan adlarını korursanız iki ana bilgisayar adı elde edersiniz: `shop.example.co.uk` ve `www.example.co.uk`. Tekrarlanan eşleşmeleri korumak için tekrarları kaldırma seçeneğini kapatın.

## Alan adı nedir?

Varsayılan sonuç, bazen kök alan adı da denilen kaydedilebilir alan adıdır. Genel son eki ve onun solundaki bir etiketi içerir. Ana bilgisayar adının yalnızca son iki bölümünü almak, bu son ek altındaki her site için `co.uk` sonucunu verirdi.

Birlikte gelen Public Suffix List özel son ekleri de içerir. Örneğin `alice.github.io` ve `bob.github.io` ayrı siteler olarak kalır. Çıktı küçük harflidir. Uluslararası adlar ASCII [Punycode](/tr/tools/unicode-punycode-converter/) kullanır; böylece `bücher.de`, `xn--bcher-kva.de` olur.

## Sonuç sayısı neden giriş satırlarından daha az?

Araç HTTP ve HTTPS bağlantılarını, `//` ile başlayan adresleri ve isteğe bağlı yol içeren yalın ana bilgisayar adlarını kabul eder. Boş satırları, e-posta ve IP adreslerini, geçersiz ana bilgisayar adlarını, site adı olmayan son ekleri ve listede bulunmayan son ekleri atlar. Tekrarları kaldırma kapalı olsa bile atlanan satırlar için yer tutucu bırakılmaz. İşlem tarayıcınızda gerçekleşir ve sitenin varlığı kontrol edilmez.

Paragraflardaki bağlantılar için önce [metinden URL çıkarın](/tr/tools/url-extractor/). Sayfa kaynağı için [HTML bağlantı çıkarıcısını](/tr/tools/html-link-extractor/) kullanın.
