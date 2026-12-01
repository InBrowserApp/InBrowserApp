## Lihat patch Git

Tempel keluaran `git diff --no-color` atau `git show --format=`, atau pilih **Buka file** untuk membaca file lokal `.patch` atau `.diff`. Pilih **Lihat patch**, lalu pilih file untuk melihat perubahannya. Pilih **Gunakan contoh** untuk melihat patch yang memuat perubahan teks dan perubahan pada file tanpa perubahan baris teks. Penampil membaca patch di browser.

## Baca unified diff

Unified diff mengelompokkan perubahan yang berdekatan ke dalam blok. Header seperti `@@ -4,3 +4,4 @@` menunjukkan nomor baris awal dan jumlah baris sebelum dan sesudah perubahan. Baris yang diawali `-` telah dihapus, baris yang diawali `+` telah ditambahkan, dan spasi di awal menandai baris konteks yang ada di kedua versi. Kolom Sebelum dan Sesudah menunjukkan posisi tiap baris pada kedua versi. Penanda karakter baris baru yang hilang berlaku untuk baris tepat di atasnya.

## Kenali perubahan nama, izin, dan perubahan biner

Patch Git dapat mencatat perubahan nama, penyalinan, atau perubahan mode file tanpa perubahan pada baris teks. Misalnya, mengubah mode dari `100644` menjadi `100755` membuat file biasa dapat dijalankan. Penampil menandai perubahan biner di daftar file. Penampil juga dapat membaca lampiran teks standar yang dihasilkan oleh `git format-patch`.

## Lihat perubahan pada commit merge

Diff gabungan dari commit merge menampilkan beberapa kolom nomor baris lama dalam blok yang sama. Untuk melihat patch dalam format unified diff yang terpisah bagi setiap commit induk, jalankan `git show -m --format= HEAD` pada commit merge saat ini. Penampil menampilkan perubahan yang tercatat dalam patch. Untuk membandingkan dua versi teks lengkap, gunakan alat Pembanding Teks di situs ini. [Format patch Git](https://git-scm.com/docs/diff-generate-patch.html)
