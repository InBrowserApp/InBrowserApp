## Jana kelas data Kotlin daripada JSON

Tampal objek atau tatasusunan JSON, atau buka fail UTF-8. Pilih nama jenis akar, kemudian salin kod Kotlin atau muat turun fail `.kt`. Penjana berjalan dalam pelayar. Kod mengandungi nama sifat, jadi periksanya sebelum berkongsi.

Bagi `{"user_id":42,"active":true}`, penjana menghasilkan kelas data `@Serializable` dengan `val userId: Long` dan `val active: Boolean`. Anotasi `@SerialName("user_id")` mengekalkan kunci JSON. Objek bersarang mendapat kelas masing-masing.

## Nyahkod respons API

Dayakan pemalam pengkompil pensirian Kotlin dan tambah pustaka `kotlinx-serialization-json`. Dengan nama jenis lalai dan rentetan JSON dalam `text`, gunakan ungkapan berikut dalam aplikasi anda.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Bagi tatasusunan peringkat teratas, `Response` ialah alias jenis untuk senarai. Dalam `[{"id":1,"name":"Ada"},{"id":2}]`, rekod kedua tiada kunci name, maka kelas item menggunakan `val name: String? = null`. Jika setiap rekod mempunyai kunci itu tetapi sebahagian nilainya null, sifat tersebut boleh bernilai null tanpa nilai lalai.

## Semak jenis yang disimpulkan

Sampel tidak dapat membuktikan medan yang wajib. Rentetan kekal sebagai rentetan, termasuk tarikh. Integer dalam julat 64 bit bertanda menggunakan `Long`. Nilai perpuluhan mungkin menggunakan `Double`, yang boleh membundarkan nombor. Semak ketepatan sebelum menggunakannya untuk wang. Tatasusunan kosong, jenis bercampur dan nombor di luar julat yang disokong mungkin memerlukan `JsonElement`.

Gunakan [Penjana JSON Schema](../json-schema-generator/) untuk menerangkan data secara berasingan atau [jana kelas Java](../json-to-java/) untuk Jackson.
