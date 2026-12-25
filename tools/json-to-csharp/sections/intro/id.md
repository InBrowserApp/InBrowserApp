## Buat kelas C# dari JSON

Tempel objek atau array JSON, atau buka file JSON UTF-8. Pilih nama kelas akar, lalu salin kode atau unduh `Models.cs`. Pembuatan berlangsung di browser. Nama properti muncul di sumber, jadi periksa sebelum berbagi.

Misalnya, `{"user_id":42,"isActive":true}` menghasilkan properti `long` bernama `UserId` dan properti `bool` bernama `IsActive`. Atribut `JsonPropertyName` mempertahankan kunci JSON asli meskipun nama C# berubah.

## Baca data dengan System.Text.Json

Tambahkan file yang dihasilkan ke proyek .NET 8. Dengan nama kelas default dan string bernama `json`, deserialisasikan seperti ini:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Array tingkat teratas menghasilkan kelas koleksi. Untuk `[{"id":1,"name":"Ada"},{"id":2}]`, generator memeriksa kedua rekaman dan menjadikan `Name` nullable karena rekaman kedua tidak memilikinya. Properti hilang dan null eksplisit sama-sama dapat menjadi null di C#.

## Periksa tipe yang disimpulkan

String tetap string, termasuk tanggal dan pengenal dengan nol di depan. Bilangan bulat biasa menggunakan `long` dan pecahan umum menggunakan `decimal`. Array kosong, bidang hanya null, nilai tidak cocok, dan angka di luar presisi yang didukung dapat menghasilkan `JsonElement`. Tinjau bidang ini terhadap dokumentasi API.

Contoh tidak dapat menetapkan setiap bidang wajib atau nilai mendatang. Uji lebih banyak respons sebelum mengandalkan model. Gunakan [generator JSON Schema](../json-schema-generator/) untuk mendeskripsikan data secara terpisah, atau [JSON ke TypeScript](../json-to-typescript-zod/) untuk klien web.
