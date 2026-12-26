## API yanıtından Java sınıfları oluşturun

Bir JSON nesnesi veya dizisi yapıştırın ya da UTF-8 dosyası açın. Genel sınıf adını belirleyin, ardından kodu kopyalayın veya ilgili `.java` dosyasını indirin. İşlem tarayıcınızda kalır. Kod özellik adlarını ve çıkarılan türleri içerir; paylaşmadan önce bunları kontrol edin.

Örneğin `{"user_id":42,"active":true}`, genel `Long userId` ve `Boolean active` alanlarını üretir. Jackson `@JsonProperty("user_id")` anotasyonu özgün anahtarı Java alanına eşler. İç içe nesneler aynı dosyada statik sınıflara dönüşür.

## JSON’u Jackson ile okuyun

Projenize Jackson Databind 2.x ekleyin. Varsayılan sınıf adı ve `json` adlı bir dizeyle, `IOException` işleyen bir yöntem içinde şunu kullanın:

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Üst düzey dizi, `ArrayList` alt sınıfı oluşturur. `[{"id":1,"name":"Ada"},{"id":2}]` için iki kayıt da öğe sınıfına katkıda bulunur. İkinci öğenin `name` değeri null olur. Eksik alanlar ve açık null değerleri aynı Java değerine sahip olabilir.

## Çıkarılan türleri kontrol edin

Tarihler ve başında sıfır olan kimlikler dahil dizeler dize kalır. Tam sayılar `Long` veya `BigInteger`, ondalık değerler `BigDecimal` kullanır. Boş diziler, yalnızca null alanlar ve karma türler `JsonNode` gerektirebilir. Bunları API belgelerinizle karşılaştırın. Boş özellik adları desteklenmez.

Bir örnek hangi alanların zorunlu olduğunu kanıtlayamaz. Yapıyı ayrı açıklamak için [JSON Schema oluşturucuyu](../json-schema-generator/) veya web istemcisi için [TypeScript türleri oluşturmayı](../json-to-typescript-zod/) kullanın.
