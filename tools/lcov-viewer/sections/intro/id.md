## Cara membaca laporan lcov.info

Buka file teks LCOV dari pengujian lokal atau artefak CI. Misalnya, proyek JavaScript yang menggunakan Istanbul dapat menulisnya ke `coverage/lcov.info`. Penampil membacanya di browser tanpa mengambil file sumber. Cari jalur atau tampilkan hanya file dengan baris yang belum tercakup. Salin nomor baris ke komentar tinjauan dan buka revisi yang sesuai di editor.

## Apa yang dihitung sebagai baris tercakup?

Rekaman `SF:` memulai sebuah file sumber. Dalam `DA:5,0`, angka pertama adalah nomor baris dan angka kedua jumlah eksekusi: baris 5 tidak pernah dijalankan. Jumlah positif mencakup baris sekali, meskipun tes menjalankannya ribuan kali. Rentang `5-6, 9` berarti baris 5, 6, dan 9 terlewat.

Contoh mencakup 3 dari 6 baris, 3 dari 4, dan 2 dari 2 pada tiga file. Cakupan keseluruhan adalah 8 ÷ 12 ≈ 66,67%; setiap baris yang dilaporkan memiliki bobot sama. Merata-ratakan persentase tiga file menghasilkan 75% dan melebih-lebihkan cakupan.

## Mengapa hasil bisa berbeda dari CI?

Hanya baris dalam rekaman `DA:` yang dihitung; file tanpanya diabaikan. Entri berulang untuk jalur dan baris yang sama dihitung sekali, dan hit pada tes mana pun dianggap tercakup. Penulisan jalur berbeda tetap terpisah. Gunakan satu revisi sumber; ketidakcocokan versi atau checksum menghentikan perhitungan.

Tampilan ini tidak mencakup cakupan fungsi dan cabang. Menjalankan satu baris tidak membuktikan semua kondisi telah diuji atau tes lulus. Untuk memeriksa kegagalan dan tes yang dilewati, buka hasil terkait di [Penampil JUnit XML](/id/tools/junit-xml-viewer/).
