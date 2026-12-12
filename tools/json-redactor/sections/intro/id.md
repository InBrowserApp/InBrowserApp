## Cara menyamarkan bidang dalam JSON

Tempel objek atau array JSON, atau buka berkas UTF-8. Pilih **Cari bidang** untuk melihat nama bidang dan jumlah kemunculannya. Nama umum seperti `email`, `password`, dan `access_token` sudah dipilih. Cari dalam daftar dan centang bidang lain yang ingin disembunyikan. Pencarian hanya memfilter daftar. Pilihan Anda tetap berlaku untuk seluruh dokumen.

Tinjau **JSON yang disamarkan** sebelum menyalin atau mengunduhnya. **Edit teks asli** mengembalikan Anda ke input. Pemrosesan berjalan secara lokal di peramban.

## Apa yang terjadi pada objek dan array bertingkat?

Memilih `email` mengganti setiap nilai dengan nama yang sama persis, termasuk di dalam array. Misalnya, `{"user":{"email":"ada@example.com","id":42}}` menjadi `{"user":{"email":"[REDACTED]","id":42}}`. Nama `Email` adalah pilihan terpisah. Jika nama muncul dua kali dalam objek yang sama, kedua nilainya diganti.

Memilih `user` pada contoh yang sama menghasilkan `{"user":"[REDACTED]"}`. Seluruh objek diganti dengan satu string, sehingga bidang terpilih di dalamnya tidak menambah jumlah penggantian. Aturan yang sama berlaku untuk array. Nilai yang tidak dipilih mempertahankan bentuk aslinya, termasuk pengenal numerik besar.

## Apa yang harus diperiksa sebelum membagikan JSON?

Saran didasarkan pada nama bidang. Informasi pribadi masih dapat muncul dalam kunci, URL, pesan, atau string yang berisi JSON lain. Baca hasilnya dan periksa bidang yang digunakan aplikasi Anda. Teks pengganti mengubah tipe angka, objek, atau array menjadi string. Gunakan salinan yang disamarkan sebagai contoh dan simpan yang asli untuk aplikasi yang memerlukan tipe aslinya.
