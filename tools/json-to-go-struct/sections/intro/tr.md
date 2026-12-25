## JSON’dan Go struct oluşturun

Bir JSON nesnesi veya dizisi yapıştırın ya da yerel dosya açın. `User` gibi dışa aktarılan bir tür adı seçin. Bildirimi paketinize kopyalayın veya eksiksiz Go kaynak dosyasını indirip paket adını düzenleyin. İşlem tarayıcınızda kalır.

Örneğin `{"user_id":42,"active":true}` bu alanları oluşturur. Etiketler Go verileri okurken orijinal JSON anahtarlarını korur.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Diziler ve eksik alanlar nasıl işlenir?

Oluşturucu tüm dizi öğelerini inceler ve nesne alanlarını birleştirir. İç içe nesneler satır içi struct kullanır. Eksik veya bazen null olan alan, türü biliniyorsa işaretçi alır. Eksik alanlar ayrıca `omitempty` alır. Yeni bir struct içine kod çözülürken hem eksik hem null değerler nil olabilir.

Büyük kimliklerin kesinliğini korumak için sayılar `json.Number` kullanır. `encoding/json` içe aktarın ve gerektiğinde `Int64()` veya `Float64()` çağırarak hatayı kontrol edin. Tarihler dahil dizeler dize olarak kalır.

## Neleri kontrol etmeliyim?

Boş diziler, karma türler ve yalnızca null içeren örnekler bazı türleri belirsiz bırakır; bu nedenle kod `any` kullanır (Go 1.18 veya sonrası). Virgül içerenler gibi etiketlerde gösterilemeyen anahtarlara sahip nesneler `map[string]any` kullanır. `any` içindeki sayılarda yuvarlamayı önlemek için `Decoder.UseNumber()` kullanın.

Çıkarılan türleri API sözleşmenizle karşılaştırın. Bir örnek hangi alanların zorunlu olduğunu garanti etmez. Bir şemayı incelemek için [JSON Schema oluşturucuyu](/tr/tools/json-schema-generator/) kullanın.
