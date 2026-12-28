## Bandingkan dua file bahasa JSON

Tempel teks asli di kolom bahasa sumber dan teks terjemahan di kolom terjemahan, atau buka dua file JSON UTF-8. Di layar kecil, sumber ditampilkan lebih dulu. Laporan diperbarui saat Anda mengedit. Pilih kategori untuk mempersempit daftar, lalu salin semua masalah yang sesuai, termasuk yang berada di luar baris yang terlihat. Kedua file tetap berada di browser Anda.

## Temukan kunci terjemahan yang hilang

Jika sumber berisi `{"menu":{"save":"Save"}}` dan terjemahan berisi `{"menu":{}}`, jalur yang hilang adalah `$["menu"]["save"]`. Kunci bernama `menu.save` ditampilkan sebagai `$["menu.save"]`. Huruf besar dan kecil dibedakan. Indeks array dimulai dari nol. Jika seluruh grup hilang, laporan hanya mencantumkan grup tersebut sekali.

Kunci tambahan hanya muncul dalam terjemahan. Terjemahan kosong adalah string kosong atau hanya berisi spasi ketika sumber memiliki teks. Mengganti string dengan angka, objek, array, atau `null` mengubah tipenya. Kunci duplikat dalam objek yang sama harus diperbaiki sebelum perbandingan.

## Periksa placeholder dalam pesan terjemahan

Mengubah `Hello, {{name}}!` menjadi `Bonjour, {{nom}} !` juga mengubah variabel yang dicari aplikasi. Pemeriksa membandingkan token sederhana seperti `{{name}}`, `{count}`, dan `{0}`. Token boleh berpindah, tetapi nama, bentuk kurung kurawal, dan jumlah kemunculannya harus cocok.

Perubahan kata biasa diabaikan. Periksa tata bahasa, aturan jamak, dan pesan ICU yang kompleks secara terpisah. Untuk membandingkan nilai secara menyeluruh, gunakan [Jalur Perbedaan JSON](/id/tools/json-diff-path/). Untuk file terjemahan dwibahasa, gunakan [Pemeriksa Terjemahan XLIFF / PO](/id/tools/xliff-po-translation-checker/).
