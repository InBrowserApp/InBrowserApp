## Cara memisahkan lembar Excel menjadi file terpisah

Pilih buku kerja `.xlsx` lokal. Periksa nama lembar dan rentang terpakai, lalu pilih tab yang dibutuhkan. Satu tab terpilih diunduh sebagai satu file XLSX. Beberapa tab diunduh dalam satu ZIP dengan buku kerja terpisah untuk setiap lembar. Misalnya, memilih January dan February menghasilkan `January.xlsx` dan `February.xlsx`.

Setiap file memiliki satu lembar kerja terlihat dengan nama tab asli. Alat menyesuaikan nama file yang mengandung karakter terlarang atau bertabrakan. Buku kerja asli tetap di perangkat dan tidak berubah.

## Apa yang terjadi pada rumus?

Setiap buku kerja baru berisi nilai sel tersimpan. Rumus yang merujuk ke tab lain mempertahankan hasil terakhir yang disimpan, sehingga Anda dapat membagikan ringkasan tanpa lembar sumber. Rumusnya sendiri dihapus. Browser tidak menghitung ulang buku kerja. Jika hasil tidak tersedia, sel tersebut kosong. Hitung ulang dan simpan di Excel sebelum memisahkan jika nilainya perlu diperbarui.

## Apa yang perlu diperiksa sebelum berbagi?

Awalnya hanya lembar kerja yang terlihat yang dipilih. Lembar tersembunyi atau sangat tersembunyi menjadi terlihat jika Anda memilihnya untuk diekspor. **Baris dan kolom tersembunyi disertakan.** Periksa data yang diekspor, termasuk hasil tersimpan dari lembar lain, sebelum mengirimkannya.

Teks, angka, tanggal, format angka umum, dan sel gabungan dipertahankan. Warna, font, bagan, gambar, komentar, tautan, dan pengaturan buku kerja tidak disertakan. Alat ini menerima buku kerja XLSX tanpa enkripsi. Untuk file lama, gunakan [XLS ke XLSX](../xls-to-xlsx-converter/) terlebih dahulu.

Untuk mengekspor satu CSV per lembar, gunakan [pengekspor data lembar bentang](../spreadsheet-data-export/). Untuk membagi satu tabel berdasarkan jumlah baris atau ukuran, gunakan [pemecah CSV](../csv-splitter/).
