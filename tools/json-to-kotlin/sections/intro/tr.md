## JSON’dan Kotlin veri sınıfları oluşturma

Bir JSON nesnesi veya dizisi yapıştırın ya da UTF-8 dosyası açın. Kök tür adı seçin, ardından Kotlin kodunu kopyalayın veya `.kt` dosyasını indirin. Oluşturucu tarayıcınızda çalışır. Kod özellik adlarını içerir. Paylaşmadan önce kontrol edin.

`{"user_id":42,"active":true}` için oluşturucu, `@Serializable` içeren ve `val userId: Long` ile `val active: Boolean` özelliklerine sahip bir veri sınıfı oluşturur. `@SerialName("user_id")` anotasyonu JSON anahtarını korur. İç içe nesneler için ayrı sınıflar oluşturulur.

## API yanıtını çözümleme

Kotlin serialization derleyici eklentisini etkinleştirin ve `kotlinx-serialization-json` kütüphanesini ekleyin. Varsayılan tür adı ve `text` içindeki JSON metniyle şu ifadeyi kullanın:

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Üst düzey bir dizide `Response`, liste için bir tür takma adıdır. `[{"id":1,"name":"Ada"},{"id":2}]` örneğinde ikinci kayıtta ad bulunmaz. Bu nedenle öğe sınıfı `val name: String? = null` kullanır. Anahtar tüm kayıtlarda bulunuyor ama bazı değerler null ise özellik null alabilir, ancak varsayılan değeri yoktur.

## Çıkarılan türleri kontrol etme

Bir örnek hangi alanların zorunlu olduğunu kanıtlamaz. Tarihler dahil metinler metin olarak kalır. İşaretli 64 bit aralığına sığan tam sayılar `Long` kullanır. Ondalık değerler sayıları yuvarlayabilen `Double` kullanabilir. Para için kullanmadan önce hassasiyeti kontrol edin. Boş diziler, karma türler ve desteklenen aralık dışındaki sayılar için `JsonElement` gerekebilir.

Verileri ayrı tanımlamak için [JSON Schema Oluşturucuyu](../json-schema-generator/) kullanın veya Jackson için [Java sınıfları oluşturun](../json-to-java/).
