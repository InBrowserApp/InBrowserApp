## Jana struct Swift daripada JSON

Tampal objek atau tatasusunan JSON, atau buka fail UTF-8. Tetapkan nama jenis akar dan salin kod ke Xcode atau muat turun fail `.swift`. Penjana berjalan dalam pelayar anda. Kod mengandungi kunci JSON, jadi semaknya sebelum berkongsi.

Untuk `{"user_id":42,"active":true}`, struct yang dijana mempunyai `let userId: Int64` dan `let active: Bool`. Enum `CodingKeys` memetakan `userId` kepada `"user_id"`. Gunakan strategi penyahkodan kunci lalai supaya pemetaan digunakan pada kunci asal.

## Nyahkod respons API

Dengan nama lalai dan JSON dalam nilai Foundation `Data` bernama `data`, nyahkodkannya dalam fungsi yang boleh melempar ralat.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Untuk `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` ialah alias jenis untuk tatasusunan. Rekod kedua tiada nama, jadi struct item menggunakan `let name: String?`. Kunci yang tiada dan `null` yang dinyatakan secara jelas kedua-duanya dinyahkod menjadi `nil`. Apabila model dikodkan semula, kunci ini mungkin digugurkan.

## Semak jenis yang disimpulkan

Contoh tidak dapat membuktikan bahawa medan sentiasa wujud. Tarikh kekal sebagai rentetan. Integer bertanda 64-bit menggunakan `Int64`. Nombor perpuluhan mungkin dibundarkan apabila dinyahkod sebagai `Double`. Semak wang dan pengecam besar berdasarkan kontrak API. Tatasusunan kosong, nilai bercampur dan medan yang hanya mengandungi null mungkin menggunakan jenis `JSONValue` yang disertakan. Nombor yang sangat besar boleh melebihi had penyahkod.

Gunakan [Penjana JSON Schema](../json-schema-generator/) untuk menerangkan respons secara berasingan atau [jana kelas data Kotlin](../json-to-kotlin/) untuk klien Android.
