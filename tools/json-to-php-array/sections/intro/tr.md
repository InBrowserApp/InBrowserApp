## JSON’u PHP’de ilişkisel diziye dönüştürme

Bir JSON nesnesi veya dizisi yapıştırın ya da UTF-8 JSON dosyası açın. Dönüştürme tarayıcınızda gerçekleşir. **Diziyi kopyala**, `$data =` gibi bir atamadan sonra yapıştırabileceğiniz bir ifade verir. İfadeyi bitirmek için noktalı virgül ekleyin. Oluşturulan kod gerçek değerleri içerir; paylaşmadan önce özel veri olup olmadığını kontrol edin.

Örneğin `{"id":"007","roles":["editor"],"active":true}` şu PHP dizisini verir.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Yapılandırma dosyası veya test verisi yükleme

`data.php` dosyasını kaydetmek için **.php indir** seçeneğini seçin. Dosya `<?php` ile başlar ve diziyi döndürür. Dosyayı inceleyin, betiğinizin yanına koyun ve `$data = require __DIR__ . '/data.php';` ile yükleyin. Canlı bir API yanıtı için bunun yerine JSON’u çalışma zamanında `json_decode($json, true)` ile çözün.

## PHP anahtarları ve sayıları nasıl işler

JSON nesneleri ilişkisel dizilere dönüşür; listeler sıfırdan başlayan indisler kullanır. Hem `{}` hem de `[]`, `[]` olur. PHP `"8"` gibi bir anahtarı `8` tam sayısına dönüştürür, ancak `"08"` bir dize olarak kalır. Sonucu yeniden JSON olarak kodlamak, ardışık tam sayı anahtarları olan bir nesneyi listeye dönüştürebilir.

Çıktı 64 bit PHP 7 veya sonraki sürümleri hedefler. Tırnak içindeki kimlikler baştaki sıfırları korur. Ondalıklı ve üslü değerler kayan nokta kullanır ve yuvarlanabilir. Dizelerde dolar işaretleri, tırnak işaretleri ve ters eğik çizgiler kaçırılır. Girdiyi incelemek için [JSON Biçimlendirici](../json-formatter/) kullanın veya veritabanı test verileri için [JSON’u SQL INSERT ifadelerine dönüştürün](../json-to-sql-insert-converter/).
