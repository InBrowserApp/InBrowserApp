## Buat model Dart untuk Flutter

Tempel respons API atau buka file JSON UTF-8. Atur nama tipe root, lalu salin kode ke proyek atau unduh file `.dart`. Generator berjalan secara lokal dan mempertahankan kunci JSON asli dalam kode. Periksa kuncinya sebelum berbagi.

Untuk `{"user_id":42,"active":true}`, kelas memiliki field final `int userId` dan `bool active`. Factory `fromJson` membaca `user_id`, sedangkan `toJson` menulis kunci yang sama. Objek bersarang memiliki kelas masing-masing.

## Dekode dan enkode respons

Kode Dart 3 yang dihasilkan menggunakan `dart:convert`. Anda dapat menggunakannya tanpa memasang paket atau menjalankan proses build. Dengan nama bawaan dan string JSON di `text`, panggil fungsi pembantu ini dalam aplikasi.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Untuk `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` adalah alias untuk `List<ResponseItem>`. Item kedua tidak memiliki name sehingga `name` menjadi `String?`. Field yang tidak ada dapat ditulis kembali sebagai `null`.

## Periksa tipe yang disimpulkan

Satu contoh tidak dapat menunjukkan semua kemungkinan respons API. String tetap menjadi string, termasuk tanggal. List kosong dan nilai yang tidak kompatibel dapat menghasilkan `Object?`. Periksa pengenal besar dan jumlah desimal karena dekode JSON dapat kehilangan presisi, terutama di web. Pertimbangkan mengirim pengenal sebagai string.

Periksa contoh lain dengan [pemformat JSON](../json-formatter/) atau jelaskan struktur yang diharapkan dengan [pembuat JSON Schema](../json-schema-generator/).
