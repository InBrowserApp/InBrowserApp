## Ratakan JSON menjadi jalur kunci

Tempel respons API atau buka file UTF-8. **Ratakan** mengubah bidang bertingkat menjadi satu objek JSON. Misalnya, `{"user":{"name":"Maya"},"tags":["web","app"]}` menjadi `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Ini memudahkan perbandingan bidang atau penyuntingan kunci terjemahan. Untuk menempatkan rekaman dalam kolom spreadsheet, gunakan [konverter JSON ke CSV](/id/tools/json-to-csv-converter/).

## Pulihkan objek dan array

Pilih **Pulihkan struktur** untuk membangun kembali JSON bertingkat dari objek datar, atau gunakan hasil sebagai input untuk membalik konversi. Titik memisahkan kunci objek. Indeks array dimulai dari nol dan memakai kurung siku. Array tingkat teratas menggunakan jalur seperti `[0].name`. Jalur `items.0` merujuk kunci objek bernama `0`, sedangkan `items[0]` merujuk elemen array.

Gunakan kunci dalam tanda kutip di dalam kurung siku untuk titik atau kurung literal maupun nama kosong. Contohnya, jalur `["a.b"]` mewakili satu kunci. Dalam JSON, tanda kutip perlu di-escape, seperti `{"[\"a.b\"]":1}`. Alat ini mempertahankan angka besar, null, objek kosong, dan array kosong. Array akar kosong tetap `[]`.

## Mengapa konversi bisa gagal?

Setiap nilai datar harus berupa skalar, objek kosong, atau array kosong. Kunci duplikat, indeks array yang hilang, dan konflik seperti `a` bersama `a.b` ditolak untuk mencegah kehilangan data. Gunakan [pemformat JSON](/id/tools/json-formatter/) untuk memeriksa input. Semua pemrosesan berlangsung di browser. Input dan output masing-masing dibatasi 1 MiB, hingga 64 tingkat dan 50.000 node.
