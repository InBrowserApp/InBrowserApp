## JSON yanıtından C# sınıfları oluşturun

Bir JSON nesnesi veya dizisi yapıştırın ya da UTF-8 JSON dosyası açın. Kök sınıf adını seçin, ardından kodu kopyalayın veya `Models.cs` indirin. Oluşturma tarayıcınızda çalışır. Özellik adları kaynakta görünür; paylaşmadan önce kontrol edin.

Örneğin `{"user_id":42,"isActive":true}`, `UserId` adlı bir `long` özellik ve `IsActive` adlı bir `bool` özellik üretir. `JsonPropertyName` öznitelikleri C# adları değişse bile özgün JSON anahtarlarını korur.

## Verileri System.Text.Json ile okuyun

Oluşturulan dosyayı bir .NET 8 projesine ekleyin. Varsayılan sınıf adı ve `json` adlı bir dizeyle şöyle seri durumdan çıkarın:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Üst düzey dizi bir koleksiyon sınıfı oluşturur. `[{"id":1,"name":"Ada"},{"id":2}]` için oluşturucu iki kaydı da kontrol eder ve ikincisi `Name` alanını içermediği için onu null olabilir yapar. Eksik özellik ve açık null değeri C# içinde null olabilir.

## Çıkarılan türleri kontrol edin

Tarihler ve başında sıfır olan kimlikler dahil dizeler dize kalır. Sıradan tam sayılar `long`, yaygın kesirli sayılar `decimal` kullanır. Boş diziler, yalnızca null alanlar, uyumsuz değerler ve desteklenen duyarlılık dışındaki sayılar `JsonElement` üretebilir. Bu alanları API belgeleriyle karşılaştırın.

Bir örnek tüm zorunlu alanları veya gelecekteki değerleri belirleyemez. Modele güvenmeden önce daha fazla yanıtla test edin. Verileri ayrı açıklamak için [JSON Schema oluşturucuyu](../json-schema-generator/) veya web istemcisi için [JSON’dan TypeScript’e](../json-to-typescript-zod/) aracını kullanın.
