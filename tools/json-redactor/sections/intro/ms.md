## Cara menyamarkan medan dalam JSON

Tampal objek atau tatasusunan JSON, atau buka fail UTF-8. Pilih **Cari medan** untuk melihat nama medan dan kekerapan kemunculannya. Nama lazim seperti `email`, `password` dan `access_token` dipilih terlebih dahulu. Cari dalam senarai dan tandakan medan lain yang ingin disembunyikan. Carian hanya menapis senarai. Pilihan anda masih terpakai pada seluruh dokumen.

Semak **JSON yang disamarkan** sebelum menyalin atau memuat turunnya. **Edit asal** membawa anda kembali ke input. Pemprosesan berjalan secara setempat dalam pelayar anda.

## Apa berlaku kepada objek dan tatasusunan bersarang?

Memilih `email` menggantikan setiap nilai dengan nama yang tepat itu, termasuk di dalam tatasusunan. Contohnya, `{"user":{"email":"ada@example.com","id":42}}` menjadi `{"user":{"email":"[REDACTED]","id":42}}`. Nama `Email` ialah pilihan berasingan. Jika nama muncul dua kali dalam objek yang sama, kedua-dua nilai digantikan.

Memilih `user` dalam contoh yang sama menghasilkan `{"user":"[REDACTED]"}`. Seluruh objek digantikan dengan satu rentetan, jadi medan terpilih di dalamnya tidak menambah bilangan penggantian. Peraturan yang sama terpakai pada tatasusunan. Nilai yang tidak dipilih mengekalkan ejaan asalnya, termasuk pengecam angka yang besar.

## Apa yang perlu disemak sebelum berkongsi JSON?

Cadangan berdasarkan nama medan. Butiran peribadi masih boleh muncul dalam kunci, URL, mesej atau rentetan yang mengandungi JSON lain. Baca hasil dan semak medan yang digunakan aplikasi anda. Pemegang tempat menukar jenis nombor, objek atau tatasusunan kepada rentetan. Gunakan salinan yang disamarkan sebagai contoh dan simpan yang asal untuk aplikasi yang memerlukan jenis asal.
