## Buat kelas Java dari respons API

Tempel objek atau array JSON, atau buka berkas UTF-8. Tentukan nama kelas publik, lalu salin kode atau unduh berkas `.java` dengan nama yang sama. Pemrosesan berlangsung di browser. Periksa nama properti sebelum membagikan kode.

Misalnya, `{"user_id":42,"active":true}` menghasilkan dua field publik, `Long userId` dan `Boolean active`. Jackson menggunakan `@JsonProperty("user_id")` untuk memetakan kunci asli ke field Java. Objek bersarang menjadi kelas statis bersarang dalam berkas yang sama.

## Baca JSON dengan Jackson

Tambahkan Jackson Databind 2.x ke proyek. Jika Anda memakai nama kelas bawaan dan string bernama `json`, gunakan contoh ini dalam metode yang menangani `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Array di tingkat teratas menghasilkan subkelas `ArrayList`. Pada `[{"id":1,"name":"Ada"},{"id":2}]`, kedua objek menentukan field kelas elemen. Nilai `name` pada elemen kedua adalah null. Di Java, field yang tidak ada dan field dengan nilai null dapat menghasilkan nilai yang sama.

## Periksa tipe yang disimpulkan

String tetap berupa string, termasuk tanggal dan ID dengan nol di depan. Bilangan bulat memakai `Long` atau `BigInteger`, sedangkan desimal memakai `BigDecimal`. Array kosong, field yang hanya berisi null dan tipe campuran bisa memakai `JsonNode`. Cocokkan tipe ini dengan dokumentasi API. Nama properti kosong tidak didukung.

Satu contoh tidak cukup untuk menentukan field wajib. Gunakan generator [JSON Schema](../json-schema-generator/) untuk menjelaskan struktur data atau buat tipe [TypeScript](../json-to-typescript-zod/) untuk klien web.
