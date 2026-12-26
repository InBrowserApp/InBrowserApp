## Buat data class Kotlin dari JSON

Tempel objek atau array JSON, atau buka file UTF-8. Pilih nama tipe root, lalu salin kode Kotlin atau unduh file `.kt`. Generator berjalan di browser. Kode berisi nama properti, jadi periksa sebelum membagikannya.

Untuk `{"user_id":42,"active":true}`, generator membuat data class `@Serializable` dengan `val userId: Long` dan `val active: Boolean`. Anotasi `@SerialName("user_id")` mempertahankan kunci JSON. Objek bersarang mendapat kelas masing-masing.

## Dekode respons API

Aktifkan plugin compiler serialisasi Kotlin dan tambahkan library `kotlinx-serialization-json`. Dengan nama tipe default dan string JSON di `text`, gunakan ekspresi berikut dalam aplikasi.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Untuk array tingkat teratas, `Response` adalah alias tipe untuk list. Dalam `[{"id":1,"name":"Ada"},{"id":2}]`, record kedua tidak memiliki kunci name, sehingga kelas item menggunakan `val name: String? = null`. Jika setiap record memiliki kunci itu tetapi beberapa nilainya null, properti dapat bernilai null tanpa nilai default.

## Periksa tipe yang disimpulkan

Sampel tidak dapat membuktikan field mana yang wajib. String tetap berupa string, termasuk tanggal. Bilangan bulat yang muat dalam 64 bit bertanda menggunakan `Long`. Nilai desimal dapat menggunakan `Double`, yang dapat membulatkan angka. Periksa presisi sebelum menggunakannya untuk uang. Array kosong, tipe campuran, dan angka di luar rentang yang didukung mungkin memerlukan `JsonElement`.

Gunakan [Generator JSON Schema](../json-schema-generator/) untuk menjelaskan data secara terpisah atau [buat kelas Java](../json-to-java/) untuk Jackson.
