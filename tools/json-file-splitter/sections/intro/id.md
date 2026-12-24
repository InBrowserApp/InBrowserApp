## Pisahkan file JSON menjadi file lebih kecil

Pilih **Jumlah rekaman** untuk impor bertahap atau **Ukuran file** untuk batas unggahan. Pilih file, tetapkan batas, lalu unduh ZIP. Ekstrak dan impor bagian bernomor secara berurutan. Pemrosesan tetap di browser dan setiap bagian valid sendiri.

File JSON harus berisi array pada tingkat teratas. Dengan dua rekaman per file, `[1, 2, 3]` menjadi `[1,2]` dan `[3]`. Untuk 2.500 rekaman dan batas 1.000, ketiga file berisi **1.000**, **1.000**, dan **500** rekaman. Array dan objek bertingkat tetap bersama rekaman induknya. ID besar seperti `9007199254740993` mempertahankan setiap digit.

## Array JSON dan JSON Lines

Gunakan ekstensi `.json` untuk array. Untuk `.jsonl` atau `.ndjson`, tempatkan satu nilai JSON lengkap di setiap baris. Baris kosong dilewati dan setiap keluaran mempertahankan format masukan. Untuk mengubah format terlebih dahulu, gunakan [konverter JSON dan JSONL](/id/tools/json-jsonl-converter/).

## Cara kerja batas ukuran

Satu KB adalah 1.000 byte dan satu MB adalah 1.000.000 byte. Batas mencakup kurung dan koma array atau pemisah baris setelah setiap rekaman JSON Lines, dan berlaku untuk setiap file yang diekstrak. Satu karakter dapat memerlukan beberapa byte UTF-8. Jika satu rekaman tidak muat, naikkan batas.

Gunakan file UTF-8 hingga **100 MiB**. Satu ZIP dapat berisi hingga **2.000 file**. Jika perlu lebih banyak bagian, naikkan jumlah rekaman atau ukuran per file. Untuk menggabungkan kembali array, gunakan [Gabungkan File JSON](/id/tools/merge-json-files/) sesuai batas file dan ukurannya.
