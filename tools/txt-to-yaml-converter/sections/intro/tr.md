## Bir metin sütununu YAML listesine dönüştürün

Ad, ürün kodu veya test girdilerinden oluşan bir sütun yapıştırın ya da UTF-8 TXT dosyası açın. Varsayılan mod, boş olmayan her satır için bir dize içeren YAML dizisi oluşturur. Sırayı, yinelenen girdileri ve her satırın başı ve sonu dahil boşluklarını korur.

Örneğin şu üç satırı yapıştırın.

```text
001
true
North: blue
```

Bir YAML okuyucusu `["001", "true", "North: blue"]` ile eşdeğer üç dize görür. Dönüştürücü baştaki sıfırları korumak, `true` değerini metin tutmak ve iki noktanın anahtar oluşturmasını önlemek için gerektiğinde tırnak ekler. Sonucu bir yapılandırma dosyasına kopyalayabilir veya `.yaml` olarak indirebilirsiniz.

## Bir mesajı veya şablonu bir arada tutun

E-posta şablonu, sürüm notları veya paragraf için tek dize seçeneğini seçin. Tüm girdi tek YAML değeri olur. Boş satırlar ve son satır sonu önemlidir. Her iki modda Windows ve eski Mac satır sonları LF’ye dönüştürülür.

## Metnimde zaten anahtarlar varsa ne olur?

Bu araç her satırı veri olarak ele alır. Noktalama işaretlerinden yapılandırma yapısı çıkarmaz. Mevcut anahtarları ve değerleri korumak için [JSON YAML dönüştürücüyü](/tr/tools/json-to-yaml-converter/), [TOML YAML dönüştürücüyü](/tr/tools/toml-to-yaml-converter/) veya [.env dönüştürücüyü](/tr/tools/env-converter/) kullanın.
