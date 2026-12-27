## Tukar lajur teks menjadi regex

Tampal satu nilai setiap baris daripada hamparan, senarai kata kunci atau laporan. Penjana menganggap setiap entri sebagai teks literal, melangkau baris kosong, membuang pendua yang tepat dan mengekalkan perbezaan huruf besar dan kecil. Matikan pemangkasan jika ruang di awal atau akhir penting. Senarai kekal dalam pelayar anda.

Gunakan alat ini untuk menapis laporan mengikut beberapa halaman pendaratan, mencari mana-mana ID produk atau mengumpulkan variasi ejaan jenama. Bagi satu baris dipisahkan koma, gunakan [penukar senarai](../comma-separated-list-converter/) dahulu untuk meletakkan setiap entri pada baris tersendiri.

## Cara corak berfungsi

Cuba contoh `v1.2`, `C++` dan `A|B`. Padanan nilai penuh menghasilkan `^(?:v1\.2|C\+\+|A\|B)$`. Tanda paip yang tidak dilepaskan memisahkan pilihan. Garis miring terbalik menjadikan titik, tanda tambah dan paip dalam `A|B` sebagai aksara literal. Kumpulan bukan tangkapan memastikan kedua-dua sauh terpakai kepada semua pilihan.

- **Nilai penuh** menggunakan `^` dan `$`. Ia sepadan dengan `v1.2`, tetapi bukan `v1x2` atau `v1.20`.
- **Mengandungi** menggugurkan kedua-dua sauh supaya carian dapat mencari `C++` dalam `Learn C++ today`.
- **Bermula dengan** hanya mengekalkan `^`. Gunakan untuk awalan laluan seperti `/shop/`.
- **Berakhir dengan** hanya mengekalkan `$`. Gunakan untuk sambungan seperti `.pdf`.

Entri yang lebih panjang didahulukan supaya carian `cat` dan `catalog` boleh memadankan seluruh `catalog`. Panjang corak dikira dalam unit kod UTF-16, termasuk aksara lepas dan sauh.

## Tempat menampal hasil

Salin corak ke medan regex atau [penguji regex](../regex-tester-replacer/). Output tidak mempunyai garis miring di sekeliling atau bendera. Untuk mencari subrentetan, pilih operasi carian dalam alat destinasi. Alat yang sentiasa memadankan seluruh medan masih memerlukan padanan penuh. Kepekaan huruf besar dan kecil serta tingkah laku berbilang baris bergantung pada destinasi.

Jika corak dibenamkan dalam rentetan bertanda petik dalam kod sumber, ikut peraturan pelepasan bahasa tersebut. Contohnya, titik literal ialah `\.` dalam medan regex dan `"\\."` dalam rentetan JSON. Sesetengah perkhidmatan mengehadkan panjang corak, jadi cuba kelompok yang lebih kecil jika senarai panjang ditolak.
