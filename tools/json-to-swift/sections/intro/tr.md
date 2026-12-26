## JSON’dan Swift yapıları oluşturun

Bir JSON nesnesi veya dizisi yapıştırın ya da bir UTF-8 dosyası açın. Kök tür adını belirleyin ve kodu Xcode’a kopyalayın veya `.swift` dosyasını indirin. Oluşturucu tarayıcınızda çalışır. Kod JSON anahtarlarını içerir; paylaşmadan önce bunları gözden geçirin.

`{"user_id":42,"active":true}` için oluşturulan yapı `let userId: Int64` ve `let active: Bool` içerir. `CodingKeys` enum’u `userId` değerini `"user_id"` ile eşler. Bu eşlemelerin özgün anahtarlara uygulanması için varsayılan anahtar çözme stratejisini kullanın.

## API yanıtını çözün

Varsayılan adı ve `data` adlı bir Foundation `Data` değerindeki JSON’u kullanarak hata fırlatabilen bir fonksiyonda çözümleyin.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

`[{"id":1,"name":"Ada"},{"id":2}]` için `Response`, bir dizi türü takma adıdır. İkinci kaydın adı yoktur, bu yüzden öğe yapısı `let name: String?` kullanır. Eksik anahtar da açıkça belirtilmiş `null` da `nil` olarak çözülür. Model yeniden kodlandığında bu anahtarlar atlanabilir.

## Çıkarılan türleri gözden geçirin

Bir örnek, bir alanın her zaman bulunduğunu kanıtlamaz. Tarihler metin olarak kalır. İşaretli 64 bit tam sayılar `Int64` kullanır. Ondalık sayılar `Double` olarak çözümlenirken yuvarlanabilir. Para tutarlarını ve büyük tanımlayıcıları API sözleşmesine göre kontrol edin. Boş diziler, karışık değerler ve yalnızca null içeren alanlar, dahil edilen `JSONValue` türünü kullanabilir. Çok büyük sayılar çözücünün sınırlarını aşabilir.

Yanıtı ayrı olarak tanımlamak için [JSON Schema Oluşturucu’yu](../json-schema-generator/) kullanın veya bir Android istemcisi için [Kotlin veri sınıfları oluşturun](../json-to-kotlin/).
