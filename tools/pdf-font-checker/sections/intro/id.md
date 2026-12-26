## Cara memeriksa apakah font disematkan dalam PDF

Pilih PDF untuk melihat sumber daya fontnya. Periksa entri **Tidak disematkan** terlebih dahulu. Jika percetakan memerlukan font yang disematkan, buka dokumen sumber, pilih font yang mengizinkan penyematan, lalu ekspor ulang PDF dengan penyematan font diaktifkan. Periksa file baru sebelum mengirimnya.

Cari berdasarkan nama font untuk mempersempit laporan. Penyalinan mencakup semua hasil yang cocok, termasuk yang belum terlihat dalam daftar. Nomor halaman dimulai dari 1, termasuk sampul. Sumber daya font yang berbeda dapat memiliki nama yang sama dan status penyematan yang berbeda.

## Apa arti detail font?

- **Disematkan** berarti PDF berisi stream program font atau definisi glif untuk font Type 3. Ini tidak menjamin setiap glif berfungsi. Bahkan font standar seperti Helvetica dapat bergantung pada font pengganti jika tidak disematkan.
- **Awalan subset** seperti `ABCDEF+` dalam `ABCDEF+MyFont` menunjukkan bahwa pengekspor mungkin hanya menyertakan sebagian glif. Subset dapat disematkan. Nama saja tidak membuktikan glif mana yang tersedia.
- **ToUnicode** menunjukkan peta eksplisit dari kode karakter ke teks Unicode. Tanpanya, penyalinan masih dapat berfungsi melalui pengodean lain. Coba [ekstrak teks](../pdf-text-extractor/) untuk memeriksa hasilnya.

## Mengapa daftar bisa berbeda dari halaman cetak?

Pemeriksa mengikuti sumber daya halaman dan Form XObject yang bersarang. Sumber daya bersama dapat tercantum pada halaman yang tidak pernah menggambarnya. Pemeriksa tidak menelusuri tampilan anotasi atau pola. Halaman hasil pindai dan huruf yang diubah menjadi outline mungkin tidak memiliki sumber daya font sama sekali.

Gunakan [pemeriksa bleed PDF](../pdf-bleed-checker/) untuk dimensi potong atau [validasi PDF/A](../validate-pdfa/) untuk persyaratan pengarsipan. Daftar font saja tidak dapat memastikan kesiapan cetak atau kepatuhan.
