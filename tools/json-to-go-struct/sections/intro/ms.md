## Jana struct Go daripada JSON

Tampal objek atau tatasusunan JSON, atau buka fail setempat. Pilih nama jenis yang dieksport seperti `User`. Salin pengisytiharan ke dalam pakej anda atau muat turun fail sumber Go lengkap dan laraskan nama pakejnya. Pemprosesan kekal dalam pelayar anda.

Contohnya, `{"user_id":42,"active":true}` menjana medan berikut. Tag mengekalkan kunci JSON asal apabila Go membaca data.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Bagaimana tatasusunan dan medan tiada dikendalikan?

Penjana memeriksa semua item tatasusunan dan menggabungkan medan objek. Objek bersarang menggunakan struct sebaris. Medan yang tiada atau kadangkala null mendapat penuding apabila jenisnya diketahui. Medan yang tiada juga mendapat `omitempty`. Apabila menyahkod ke struct baharu, nilai yang tiada dan null boleh menjadi nil.

Nombor menggunakan `json.Number` untuk mengekalkan ketepatan ID besar. Import `encoding/json` dan panggil `Int64()` atau `Float64()` mengikut keperluan sambil menyemak ralat. Rentetan, termasuk tarikh, kekal sebagai rentetan.

## Apa yang perlu disemak?

Tatasusunan kosong, jenis bercampur dan sampel yang hanya mengandungi null menyebabkan beberapa jenis tidak diketahui, jadi kod menggunakan `any` (Go 1.18 atau lebih baharu). Objek dengan kunci yang tidak dapat diwakili sebagai tag, seperti kunci yang mengandungi koma, menggunakan `map[string]any`. Untuk nombor dalam `any`, gunakan `Decoder.UseNumber()` bagi mengelakkan pembundaran.

Semak jenis yang diinferens terhadap kontrak API anda. Sampel tidak menjamin medan yang diperlukan. Gunakan [penjana JSON Schema](/ms/tools/json-schema-generator/) untuk meneroka skema.
