## Buat struct Go dari JSON

Tempel objek atau array JSON, atau buka file lokal. Pilih nama tipe yang diekspor seperti `User`. Salin deklarasi ke paket Anda atau unduh file sumber Go lengkap dan sesuaikan nama paketnya. Pemrosesan tetap di browser.

Misalnya, `{"user_id":42,"active":true}` menghasilkan bidang berikut. Tag mempertahankan kunci JSON asli saat Go membaca data.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Bagaimana array dan bidang yang hilang ditangani?

Generator memeriksa semua item array dan menggabungkan bidang objek. Objek bertingkat menggunakan struct inline. Bidang yang hilang atau kadang null mendapat pointer jika tipenya diketahui. Bidang yang hilang juga mendapat `omitempty`. Saat mendekode ke struct baru, nilai yang hilang dan null dapat menjadi nil.

Angka menggunakan `json.Number` agar ID besar tetap presisi. Impor `encoding/json` dan panggil `Int64()` atau `Float64()` sesuai kebutuhan sambil memeriksa kesalahan. String, termasuk tanggal, tetap berupa string.

## Apa yang perlu ditinjau?

Array kosong, tipe campuran, dan contoh yang hanya berisi null membuat beberapa tipe tidak diketahui, sehingga kode menggunakan `any` (Go 1.18 atau lebih baru). Objek dengan kunci yang tidak dapat diwakili sebagai tag, seperti kunci yang mengandung koma, menggunakan `map[string]any`. Untuk angka di dalam `any`, gunakan `Decoder.UseNumber()` agar tidak dibulatkan.

Periksa tipe yang disimpulkan terhadap kontrak API Anda. Contoh tidak menjamin bidang mana yang wajib. Gunakan [generator JSON Schema](/id/tools/json-schema-generator/) untuk menjelajahi skema.
