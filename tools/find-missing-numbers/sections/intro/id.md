## Cara menemukan nomor yang terlewat dalam satu kolom

Tempel hingga 100.000 entri Excel tanpa judul kolom dalam urutan apa pun. Gunakan bilangan bulat nonnegatif hingga 30 digit tanpa awalan atau pemisah ribuan. Koma memisahkan entri, jadi tulis seribu sebagai `1000`. Pemeriksaan berjalan satu per satu dari nilai terkecil hingga terbesar, termasuk keduanya. **Awal** dan **Akhir** dapat memperluas rentang tetapi harus mencakup semua entri. Kolom kosong mengikuti batas daftar.

## Contoh nomor faktur berulang

Dalam `0012, 0010, 0012, 0015`, nomor yang hilang adalah `0011`, `0013`, `0014`. Kemunculan kedua `0012` diabaikan. Jika rentang dimulai dari `0009`, nomor itu juga muncul di hasil. Nol di depan dipertahankan jika semua nomor sama panjang dan setidaknya satu nomor diawali nol sebagai pengisi.

Salin satu nomor per baris atau kelompokkan nomor berurutan menjadi rentang seperti `0013–0014`. Jika lebih dari 50.000 nomor hilang, pengelompokan otomatis aktif. Atur format kolom tujuan ke teks sebelum menempel agar nol di depan dan ID panjang tetap utuh.

## Apakah nomor yang terlewat berarti data hilang?

Periksa catatan asli. Nomor mungkin dicadangkan atau faktur dibatalkan. Untuk kode berhuruf atau lompatan yang disengaja, gunakan [pembanding daftar](../list-comparer/) dengan daftar acuan lengkap. Untuk selisih tetap selain satu, gunakan [kalkulator barisan](../sequence-calculator/).
