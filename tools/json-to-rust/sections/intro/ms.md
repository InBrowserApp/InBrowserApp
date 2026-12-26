## Jana struct Rust daripada JSON

Tampal respons API atau buka fail JSON UTF-8. Pilih nama jenis akar, kemudian salin kod Rust atau muat turun fail `.rs`. Penjana berjalan setempat; nilai sampel tidak dimasukkan tetapi kunci asal disertakan.

Bagi `{"userId":42,"active":true}`, struct mempunyai medan `user_id: i64` dan `active: bool`. Atribut `#[serde(rename = "userId")]` mengekalkan kunci JSON. Objek bersarang mendapat struct sendiri.

## Nyahsiri respons dengan Serde

Dalam projek Cargo, jalankan `cargo add serde --features derive` dan `cargo add serde_json`. Gunakan `serde_json::from_str::<Response>(text)` untuk menghuraikan rentetan dan kendalikan `Result` yang dikembalikan.

Untuk tatasusunan peringkat teratas, `Response` ialah alias jenis bagi `Vec`. Dalam `[{"id":1,"name":"Ada"},{"id":2}]`, item kedua menggugurkan nama. Medan menjadi `Option<String>`. Nilai tiada dan null kedua-duanya dinyahsiri kepada `None`, yang disiri sebagai `null` secara lalai.

## Semak jenis yang diinferens

Integer menggunakan `i64` atau `u64` apabila boleh. Nilai titik terapung menggunakan `f64`, yang boleh membundarkan perpuluhan. Jenis bercampur, tatasusunan kosong dan medan yang hanya dilihat sebagai null mungkin memerlukan `serde_json::Value`. Nombor sangat besar boleh kehilangan ketepatan atau melebihi julat penghuraian. Semak sampel tambahan sebelum bergantung pada jenis; jika JSON gagal dihuraikan, gunakan [pemformat JSON](../json-formatter/).
