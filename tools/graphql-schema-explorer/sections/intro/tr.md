## GraphQL şeması açın

GraphQL Şema Tanımlama Dili (SDL) ile yazılmış metni yapıştırın, bir şema dosyası açın veya JSON biçiminde bir GraphQL introspection sonucu içe aktarın. Türleri ve özel direktifleri görmek için **Şemayı incele** seçeneğini kullanın. API’ye tarayıcıdan erişemeseniz de kayıtlı şemaları bu şekilde inceleyebilirsiniz.

## Bir alandan türüne gidin

**Örneği kullan** seçeneğini kullanıp sorgu kökünü açın. `book` alanını bulun, zorunlu `id: ID!` argümanını kontrol edin ve hangi alanları isteyebileceğinizi görmek için `Book` türünü seçin. Sondaki `!`, türün null değer alamadığını gösterir. Köşeli parantezler listeyi belirtir. `[Book!]!` örneğinde ünlem işaretleri hem listenin hem de öğelerinin null olamayacağını gösterir.

## JSON biçimindeki introspection sonucunu okuyun

GraphQL istemcinizden kaydettiğiniz introspection sonucunu açın. Gezgin, `__schema` içeren bir JSON nesnesini veya `data.__schema` içeren bir yanıtı kabul eder. Normal bir GraphQL sorgusu veri kayıtlarını döndürür. API’yi tanımlayan bir dosya almak için istemcinizin şema dışa aktarma özelliğini kullanın veya bir introspection sorgusu çalıştırın.
