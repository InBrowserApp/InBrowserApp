## Buat struct Rust dari JSON

Tempel respons API atau buka file JSON UTF-8. Pilih nama tipe akar, lalu salin kode Rust atau unduh file `.rs`. Generator berjalan lokal; nilai contoh tidak masuk kode, tetapi kunci asli disertakan.

Untuk `{"userId":42,"active":true}`, struct memiliki bidang `user_id: i64` dan `active: bool`. Atribut `#[serde(rename = "userId")]` mempertahankan kunci JSON. Objek bertingkat mendapat struct sendiri.

## Deserialisasi respons dengan Serde

Di proyek Cargo, jalankan `cargo add serde --features derive` dan `cargo add serde_json`. Gunakan `serde_json::from_str::<Response>(text)` untuk mem-parsing string dan tangani `Result` yang dikembalikan.

Untuk array tingkat teratas, `Response` adalah alias tipe bagi `Vec`. Dalam `[{"id":1,"name":"Ada"},{"id":2}]`, item kedua tidak memiliki nama. Bidang menjadi `Option<String>`. Nilai hilang dan null sama-sama dideserialisasi menjadi `None`, yang secara default diserialisasi sebagai `null`.

## Periksa tipe yang disimpulkan

Bilangan bulat memakai `i64` atau `u64` jika memungkinkan. Nilai floating-point memakai `f64`, yang dapat membulatkan desimal. Tipe campuran, array kosong, dan bidang yang hanya terlihat sebagai null mungkin memerlukan `serde_json::Value`. Angka sangat besar dapat kehilangan presisi atau melampaui rentang parser. Periksa contoh tambahan sebelum mengandalkan tipe; jika JSON gagal diurai, gunakan [pemformat JSON](../json-formatter/).
