## Ratakan JSON kepada laluan kunci

Tampal respons API atau buka fail UTF-8. **Ratakan** menukar medan bersarang kepada satu objek JSON. Contohnya, `{"user":{"name":"Maya"},"tags":["web","app"]}` menjadi `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Ini memudahkan perbandingan medan atau penyuntingan kunci terjemahan. Untuk meletakkan rekod dalam lajur hamparan, gunakan [penukar JSON kepada CSV](/ms/tools/json-to-csv-converter/).

## Pulihkan objek dan tatasusunan

Pilih **Pulihkan struktur** untuk membina semula JSON bersarang daripada objek rata, atau gunakan hasil sebagai input untuk menyongsangkan penukaran. Titik memisahkan kunci objek. Indeks tatasusunan bermula dari sifar dan ditulis dalam kurungan siku. Tatasusunan peringkat teratas menggunakan laluan seperti `[0].name`. Laluan `items.0` merujuk kunci objek bernama `0`, manakala `items[0]` merujuk unsur tatasusunan.

Gunakan kunci dalam tanda petikan di dalam kurungan siku untuk titik atau kurungan literal atau nama kosong. Contohnya, laluan `["a.b"]` mewakili satu kunci. Dalam JSON, tanda petikan memerlukan aksara lepas seperti `{"[\"a.b\"]":1}`. Alat ini mengekalkan nombor besar, null, objek kosong dan tatasusunan kosong. Tatasusunan akar kosong kekal `[]`.

## Mengapa penukaran boleh gagal?

Setiap nilai rata mesti berupa skalar, objek kosong atau tatasusunan kosong. Kunci pendua, indeks tatasusunan yang tiada dan konflik seperti `a` bersama `a.b` ditolak untuk mengelakkan kehilangan data. Gunakan [pemformat JSON](/ms/tools/json-formatter/) untuk memeriksa input. Semua pemprosesan berlaku dalam pelayar. Input dan output masing-masing terhad kepada 1 MiB, sehingga 64 aras dan 50,000 nod.
