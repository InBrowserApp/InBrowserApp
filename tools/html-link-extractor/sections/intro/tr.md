## HTML’den bağlantılar nasıl çıkarılır?

Bir makalenin, gezinme menüsünün veya e-posta şablonunun kaynağını yapıştırın ya da en fazla 2 MiB boyutunda UTF-8 HTML dosyası açın. Araç bağlantıları tekrarlar dahil belge sırasıyla listeler. İşaretlemeyi resim yüklemeden, komut dosyası çalıştırmadan veya bağlantıları açmadan yerel olarak okur.

Her satırda bir hedef için **URL’leri kopyala** kullanın. Hedefleri, bağlantı metinlerini ve `rel` değerlerini birlikte bir elektronik tabloda incelemek için **CSV indir** seçin. Tekrarlanan bağlantılar aynı hedefin etiketlerini karşılaştırmayı sağlar.

## Göreli bağlantıları tam URL’ye dönüştürme

Örneğin bu bağlantıyı yapıştırın ve özgün sayfa URL’si olarak `https://example.org/docs/start` girin.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Hedef `https://example.org/prices`, bağlantı metni `Pricing` ve ilişki `nofollow` olur. HTML’deki ilk `<base href>` geçerliyse öncelik ona verilir. Temel adres yoksa göreli bağlantılar göreli kalır.

## Hangi bağlantılar dahil edilir?

Araç `<a>` ve `<area>` üzerindeki boş olmayan `href` değerlerini okur. Web bağlantılarını, parçaları, e-posta ve telefon bağlantılarını içerir. `javascript:` ve `data:` gibi diğer şemaları atlar. Görsel bağlantılar alternatif metin kullanabilir. Etiketler kaynaktan gelir ve görüntülenen sayfadan farklı olabilir.

Yalnızca komut dosyalarıyla oluşturulan bağlantılar statik HTML’de bulunmaz. Düz metin veya Markdown için [Metinden URL Çıkarma](/tr/tools/url-extractor/) kullanın. Çevredeki paragrafları okumak için [HTML’den Metne Dönüştürücü](/tr/tools/html-to-text-converter/) kullanın.
