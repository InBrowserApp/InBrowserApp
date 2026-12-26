## Jana kelas Java daripada respons API

Tampal objek atau tatasusunan JSON atau buka fail UTF-8. Tetapkan nama kelas awam, kemudian salin kod atau muat turun fail `.java` dengan nama yang sama. Pemprosesan berlaku dalam pelayar anda. Semak nama sifat sebelum berkongsi kod.

Contohnya, `{"user_id":42,"active":true}` menghasilkan medan awam `Long userId` dan `Boolean active`. Jackson menggunakan `@JsonProperty("user_id")` untuk memadankan kunci asal dengan medan Java. Objek bersarang menjadi kelas statik bersarang dalam fail yang sama.

## Baca JSON dengan Jackson

Tambahkan Jackson Databind 2.x pada projek anda. Jika anda menggunakan nama kelas lalai dan rentetan bernama `json`, gunakan contoh ini dalam kaedah yang mengendalikan `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Tatasusunan pada peringkat teratas menghasilkan subkelas `ArrayList`. Dalam `[{"id":1,"name":"Ada"},{"id":2}]`, kedua-dua rekod menentukan medan kelas unsur. Nilai `name` bagi unsur kedua ialah null. Dalam Java, medan yang tiada dan medan dengan nilai null boleh menghasilkan nilai yang sama.

## Semak jenis yang diinferens

Rentetan kekal sebagai rentetan, termasuk tarikh dan ID yang bermula dengan sifar. Integer menggunakan `Long` atau `BigInteger` manakala nombor perpuluhan menggunakan `BigDecimal`. Tatasusunan kosong, medan yang hanya mengandungi null dan jenis bercampur mungkin menggunakan `JsonNode`. Semak jenis ini dalam dokumentasi API. Nama sifat kosong tidak disokong.

Satu sampel tidak cukup untuk menentukan medan wajib. Gunakan penjana [JSON Schema](../json-schema-generator/) untuk menerangkan struktur data atau jana jenis [TypeScript](../json-to-typescript-zod/) untuk klien web.
