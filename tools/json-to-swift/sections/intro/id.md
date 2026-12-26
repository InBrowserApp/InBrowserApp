## Buat struct Swift dari JSON

Tempel objek atau array JSON, atau buka berkas UTF-8. Atur nama tipe root dan salin kode ke Xcode atau unduh berkas `.swift`. Generator berjalan di browser. Kode menyertakan kunci JSON, jadi periksa sebelum membagikannya.

Untuk `{"user_id":42,"active":true}`, struct yang dihasilkan memiliki `let userId: Int64` dan `let active: Bool`. Enum `CodingKeys` memetakan `userId` ke `"user_id"`. Gunakan strategi decoding kunci bawaan agar pemetaan berlaku untuk kunci asli.

## Decode respons API

Dengan nama bawaan dan JSON dalam nilai Foundation `Data` bernama `data`, lakukan decoding dalam fungsi yang dapat melempar error.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Untuk `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` adalah alias tipe untuk array. Rekaman kedua tidak memiliki nama, jadi struct item menggunakan `let name: String?`. Kunci yang hilang maupun `null` eksplisit didekode menjadi `nil`. Saat model dienkode kembali, kunci tersebut dapat dihilangkan.

## Periksa tipe hasil inferensi

Contoh tidak dapat membuktikan bahwa suatu field selalu ada. Tanggal tetap berupa string. Bilangan bulat bertanda 64-bit menggunakan `Int64`. Angka desimal dapat dibulatkan saat didekode sebagai `Double`. Periksa nilai uang dan pengenal besar berdasarkan kontrak API. Array kosong, nilai campuran, dan field yang hanya berisi null dapat menggunakan tipe `JSONValue` yang disertakan. Angka yang sangat besar dapat melampaui batas decoder.

Gunakan [Generator JSON Schema](../json-schema-generator/) untuk mendeskripsikan respons secara terpisah atau [buat data class Kotlin](../json-to-kotlin/) untuk klien Android.
