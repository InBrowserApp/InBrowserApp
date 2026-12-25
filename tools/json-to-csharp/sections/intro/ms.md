## Jana kelas C# daripada JSON

Tampal objek atau tatasusunan JSON, atau buka fail JSON UTF-8. Pilih nama kelas akar, kemudian salin kod atau muat turun `Models.cs`. Penjanaan berlaku dalam pelayar. Nama sifat muncul dalam sumber, jadi semak sebelum berkongsi.

Contohnya, `{"user_id":42,"isActive":true}` menghasilkan sifat `long` bernama `UserId` dan sifat `bool` bernama `IsActive`. Atribut `JsonPropertyName` mengekalkan kunci JSON asal walaupun nama C# berubah.

## Baca data dengan System.Text.Json

Tambah fail yang dijana kepada projek .NET 8. Dengan nama kelas lalai dan rentetan bernama `json`, nyahsiri seperti berikut:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Tatasusunan peringkat teratas menghasilkan kelas koleksi. Bagi `[{"id":1,"name":"Ada"},{"id":2}]`, penjana memeriksa kedua-dua rekod dan menjadikan `Name` nullable kerana rekod kedua menggugurkannya. Sifat yang tiada dan null nyata kedua-duanya boleh menjadi null dalam C#.

## Semak jenis yang diinferens

Rentetan kekal rentetan, termasuk tarikh dan pengecam dengan sifar pendahulu. Nombor bulat biasa menggunakan `long` dan pecahan lazim menggunakan `decimal`. Tatasusunan kosong, medan hanya null, nilai tidak serasi dan nombor di luar ketepatan disokong boleh menghasilkan `JsonElement`. Semak medan ini dengan dokumentasi API.

Sampel tidak dapat menentukan setiap medan wajib atau nilai masa depan. Uji lebih banyak respons sebelum bergantung pada model. Gunakan [penjana JSON Schema](../json-schema-generator/) untuk menerangkan data secara berasingan, atau [JSON kepada TypeScript](../json-to-typescript-zod/) untuk klien web.
