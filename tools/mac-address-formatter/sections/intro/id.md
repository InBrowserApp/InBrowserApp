## Mengubah format alamat MAC

Tempel satu alamat MAC 48-bit per baris. Format yang berbeda dapat dicampur antarbaris. Pilih format keluaran dan ubah ke huruf kecil jika perlu. Salin kolom yang telah diformat ke spreadsheet atau unduh sebagai berkas teks. Daftar tetap berada di browser Anda.

Contohnya, ekspor inventaris Windows mungkin menampilkan `00-00-5E-00-53-AB`, sedangkan switch Cisco menampilkan alamat yang sama sebagai `0000.5e00.53ab`. Untuk membandingkan kedua daftar, samakan formatnya dan gunakan [pembanding daftar](../list-comparer/).

## Empat cara menulis alamat yang sama

- **Titik dua** memisahkan enam byte, seperti `00:00:5E:00:53:AB`.
- **Tanda hubung** juga memisahkan byte, seperti `00-00-5E-00-53-AB`.
- **Titik Cisco** memisahkan tiga kelompok yang masing-masing terdiri dari empat digit, seperti `0000.5E00.53AB`.
- **Heksadesimal tanpa pemisah** menggunakan semua 12 digit, seperti `00005E0053AB`.

Mengubah pemisah atau kapitalisasi tidak mengubah 48 bit alamat. Nol di depan, duplikat, dan urutan baris yang tidak kosong tetap dipertahankan. Format sel spreadsheet sebagai teks sebelum menempel untuk mencegah konversi angka otomatis.

## Mengapa sebuah baris tidak valid?

Gunakan angka `0–9` dan huruf `A–F` atau `a–f`. Periksa apakah ada nol yang hilang, pemisah yang tercampur, atau kolom tambahan. Prefiks vendor atau pengenal 64-bit bukan alamat 48-bit yang lengkap. Pilih baris pertama yang tidak valid untuk memperbaikinya sebelum mengekspor. Setiap batch dapat berisi hingga 5.000 alamat dan 100.000 karakter.

Pemformat hanya memeriksa sintaks. Alat ini tidak memverifikasi kepemilikan perangkat atau mengubah pengaturan jaringan. Untuk memeriksa prefiks terdaftar, gunakan [pencarian alamat MAC](../mac-address-lookup/).
