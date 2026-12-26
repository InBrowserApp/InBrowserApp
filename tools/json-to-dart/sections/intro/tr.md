## Flutter için Dart modelleri oluşturun

Bir API yanıtı yapıştırın veya UTF-8 kodlamalı bir JSON dosyası açın. Kök tür adını belirleyin ve kodu projenize kopyalayın ya da `.dart` dosyasını indirin. Oluşturucu yerel olarak çalışır ve özgün JSON anahtarlarını kodda korur. Paylaşmadan önce anahtarları kontrol edin.

`{"user_id":42,"active":true}` için sınıfta final alanları `int userId` ve `bool active` bulunur. `fromJson` fabrikası `user_id` anahtarını okur, `toJson` aynı anahtarı yazar. İç içe nesneler için ayrı sınıflar oluşturulur.

## Yanıtı çözümleme ve kodlama

Oluşturulan Dart 3 kodu `dart:convert` kullanır. Paket yüklemeden veya derleme adımı çalıştırmadan kullanabilirsiniz. Varsayılan ad ve `text` içindeki bir JSON dizesiyle uygulamanızda şu yardımcıları çağırın:

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

`[{"id":1,"name":"Ada"},{"id":2}]` için `Response`, `List<ResponseItem>` türünün takma adıdır. İkinci öğede ad bulunmadığından `name`, `String?` olur. Eksik bir alan geri yazılırken `null` olabilir.

## Çıkarılan türleri kontrol edin

Bir örnek, olası tüm API yanıtlarını belirleyemez. Tarihler dahil dizeler dize olarak kalır. Boş listeler ve uyumsuz değerler `Object?` sonucunu verebilir. JSON çözümlemesi özellikle web üzerinde hassasiyet kaybına yol açabileceğinden büyük kimlikleri ve ondalıklı tutarları kontrol edin. Kimlikleri dize olarak göndermeyi değerlendirin.

Diğer örnekleri [JSON Biçimlendirici](../json-formatter/) ile kontrol edin veya beklenen yapıyı [JSON Schema Oluşturucu](../json-schema-generator/) ile tanımlayın.
