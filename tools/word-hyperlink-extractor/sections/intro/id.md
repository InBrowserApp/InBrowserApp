## Cara mengekstrak hyperlink dari dokumen Word

Pilih file `.docx` tanpa enkripsi hingga 32 MiB. Cari domain, frasa, atau bagian dokumen. Salin satu tujuan, semua tujuan yang cocok satu per baris, atau unduh baris yang cocok sebagai CSV. File asli tidak berubah.

Misalnya kontrak menampilkan **Lihat ketentuan**, sedangkan tujuan sebenarnya `https://example.org/terms`. Cari `example.org` untuk meninjau semua rujukan sebelum menerbitkan. Tautan berulang tetap terpisah agar setiap lokasi dapat ditemukan.

## Menemukan tautan di Word

Bagian dokumen adalah nama file internal. Teks utama biasanya berada di `word/document.xml`. Header seperti `word/header1.xml` dibaca sekali meskipun muncul pada beberapa halaman. Nomor paragraf dimulai dari 1 di setiap bagian dan mencakup paragraf kosong serta sel tabel. Nomor ini menggambarkan struktur tersimpan, bukan nomor halaman cetak.

## Tautan apa yang disertakan?

Alat membaca hyperlink Word standar pada teks utama, tabel, header, footer, catatan kaki, dan catatan akhir. Tujuan seperti `#Appendix` menunjuk bookmark dalam dokumen yang sama. Tautan email mempertahankan awalan `mailto:` dan jalur relatif tetap relatif.

URL teks biasa, kode field, tautan langsung pada gambar atau bentuk, dan teks yang dihapus tidak disertakan. Untuk alamat web yang terlihat, tempel teks ke [ekstraktor URL](/id/tools/url-extractor/). Untuk catatan tinjauan gunakan [ekstraktor komentar Word](/id/tools/word-comment-extractor/).

Browser tidak mengunjungi atau memvalidasi tujuan. Periksa sebelum digunakan. Ekspor CSV dapat menambahkan apostrof untuk mencegah rumus spreadsheet dijalankan. Salin tujuan langsung untuk mempertahankan teks aslinya.
