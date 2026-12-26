## Jana model Dart untuk Flutter

Tampal respons API atau buka fail JSON UTF-8. Tetapkan nama jenis akar, kemudian salin kod ke dalam projek atau muat turun fail `.dart`. Penjana berjalan secara setempat dan mengekalkan kunci JSON asal dalam kod. Semak kunci sebelum berkongsi.

Untuk `{"user_id":42,"active":true}`, kelas mempunyai medan final `int userId` dan `bool active`. Factory `fromJson` membaca `user_id` dan `toJson` menulis kunci yang sama. Objek bersarang mendapat kelas masing-masing.

## Nyahkod dan enkod respons

Kod Dart 3 yang dijana menggunakan `dart:convert`. Anda boleh menggunakannya tanpa memasang pakej atau menjalankan langkah binaan. Dengan nama lalai dan rentetan JSON dalam `text`, panggil fungsi pembantu ini dalam aplikasi anda.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Untuk `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` ialah alias bagi `List<ResponseItem>`. Item kedua tiada name, jadi `name` menjadi `String?`. Medan yang tiada boleh ditulis semula sebagai `null`.

## Semak jenis yang disimpulkan

Satu sampel tidak dapat menunjukkan semua kemungkinan respons API. Rentetan kekal sebagai rentetan, termasuk tarikh. Senarai kosong dan nilai yang tidak serasi boleh menghasilkan `Object?`. Semak pengecam besar dan jumlah perpuluhan kerana penyahkodan JSON boleh kehilangan ketepatan, terutamanya di web. Pertimbangkan untuk menghantar pengecam sebagai rentetan.

Semak lebih banyak contoh dengan [pemformat JSON](../json-formatter/) atau terangkan struktur yang dijangka dengan [penjana JSON Schema](../json-schema-generator/).
