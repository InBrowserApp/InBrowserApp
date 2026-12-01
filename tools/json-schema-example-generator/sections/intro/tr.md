## Şemadan örnek JSON oluşturma

Bir JSON Schema yapıştırın veya UTF-8 kodlu bir JSON dosyası açın. Ardından **Örnek oluştur** düğmesine basın. Araç bir örnek oluşturur ve göstermeden önce şemaya uygunluğunu doğrular. API belgelerinde, test verilerinde veya geliştirme sırasında kullanmak için JSON çıktısını kopyalayın ya da indirin. Oluşturma ve doğrulama tarayıcınızda yapılır.

## Araç değerleri nasıl seçer?

Araç zorunlu alanlar, `enum` ile belirlenen değerler, dizi öğeleri ve yaygın metin biçimleri gibi özellikleri ve kısıtları dikkate alır. Varsa `examples` veya `default` değerlerini dener ve bunlar doğrulamadan geçmezse alternatif değerler üretebilir. Örneğin `role` alanı yalnızca `"admin"` ve `"member"` değerlerini kabul ediyorsa sonuç bu rollerden birini kullanır. Başka bir kombinasyon denemek için yeniden örnek oluşturun.

## Şema sürümleri ve başvurular

JSON Schema Draft 7 veya 2020-12 sürümünü kullanın. `$schema` belirtilmemişse şema 2020-12 olarak yorumlanır. Aynı dosyadaki tanımlara yerel bir JSON Pointer ile başvurun. Örneğin `"$ref": "#/$defs/user"` yazabilirsiniz. Araç uygun bir örnek bulamazsa daha basit bir şema deneyin. Araç geçerli bir şema için de uygun bir değer bulamayabilir.
