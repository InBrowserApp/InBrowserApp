## Cara membandingkan dua buku kerja Excel

Pilih file lama pada **Buku kerja asli** dan versi baru pada **Buku kerja yang diperbarui**. Perbandingan dimulai otomatis. Alat memeriksa lembar kerja dengan nama yang sama, termasuk lembar tersembunyi, dan membandingkan sel pada alamat yang sama. Anda dapat menggunakan file XLSX dan XLSM tanpa mengunggahnya.

Filter laporan berdasarkan lembar kerja atau jenis perubahan. Pilih **Unduh laporan CSV lengkap** untuk mengekspor semua perbedaan, termasuk yang di luar filter saat ini. CSV memisahkan rumus dari nilai tersimpan dan menambahkan apostrof di depan teks rumus agar spreadsheet membacanya sebagai teks.

## Temukan perubahan rumus meskipun totalnya sama

Coba contoh anggaran. Di `Budget!B4`, rumus asli adalah `=SUM(B2:B3)` dan rumus baru adalah `=B2+B3`. Keduanya menghasilkan `1500`, tetapi rumusnya berubah. Jika rumus tetap sama tetapi hasil tersimpannya berubah, laporan mencatat perubahan nilai. Sel dengan kedua perubahan dihitung sekali sebagai perubahan rumus.

File Excel dapat berisi hasil tersimpan dari perhitungan terakhir. Alat ini membaca hasil tersebut tanpa menghitung ulang rumus. Jika hasil tidak ada atau sudah usang, hitung ulang dan simpan buku kerja di Excel sebelum membandingkan lagi. Ketika Excel menyimpan rumus sekali untuk rentang sel, teks seperti `"Q1"` dalam rumus dapat keliru dianggap sebagai referensi sel. Periksa perubahan yang tidak terduga pada rumus bersama ini di Excel.

## Apa yang terjadi saat baris atau lembar kerja berpindah?

Urutan lembar kerja tidak berpengaruh. Lembar yang diganti namanya muncul sebagai satu lembar yang dihapus dan satu yang ditambahkan. Masing-masing tercantum sekali. Alat hanya membandingkan sel pada lembar yang ada di kedua file. Menyisipkan baris dapat mengubah banyak alamat. Untuk tabel dengan urutan berbeda di setiap file, gunakan [Bandingkan File Excel dan CSV](../compare-excel-csv/) untuk mencocokkan data berdasarkan ID.

## Apa saja yang dibandingkan?

Laporan membandingkan nilai tersimpan dan jenisnya, termasuk angka dan teks, serta ekspresi rumus. Tanda kutip membedakan teks dari angka dalam pratinjau. Tanggal ditampilkan sebagai nomor seri Excel yang mendasarinya. Pemformatan, bagan, komentar, makro, visibilitas lembar, dan perubahan tata letak tidak dibandingkan. File yang dilindungi kata sandi harus dibuka kuncinya terlebih dahulu. Buka salah satu versi di [Penampil XLSX](../xlsx-viewer/) untuk memeriksa tata letaknya.
