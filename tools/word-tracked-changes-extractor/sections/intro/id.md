## Cara mengekspor perubahan yang dilacak dari Word ke Excel

Pilih file Word `.docx` yang masih menyimpan riwayat revisi. Cari nama peninjau, frasa, atau jenis perubahan. **Salin daftar** menyalin revisi yang cocok sebagai teks biasa. **Unduh CSV** menyimpan semua hasil, termasuk baris yang belum ditampilkan. Buka CSV di Excel untuk mengurutkan hasil berdasarkan penulis atau tanggal. Dokumen asli tetap di perangkat Anda tanpa diubah.

Misalnya, seorang peninjau mengganti **30 hari** menjadi **45 hari** dalam kontrak. Word bisa mencatat penghapusan “30 hari” dan penyisipan “45 hari” secara terpisah. Cari **hari** untuk melihat kedua entri tersebut. Pemindahan teks juga bisa menghasilkan dua entri, masing-masing di lokasi awal dan lokasi baru.

## Cara membaca daftar revisi

Setiap baris mewakili satu potongan teks yang perubahannya dilacak. Word dapat memecah satu suntingan menjadi beberapa potongan. Nama penulis dan tanggal ditampilkan sesuai data yang tersimpan dan mungkin kosong. Bagian dokumen menunjukkan nama file internal, misalnya `word/document.xml`. Nomor paragraf dimulai dari 1 di setiap bagian, termasuk paragraf kosong dan paragraf dalam sel tabel. Penomoran ini terpisah dari nomor halaman dan penomoran daftar.

Alat ini membaca teks di isi dokumen, header, footer, catatan kaki, dan catatan akhir. Perubahan format, perubahan struktur seperti penghapusan baris tabel, dan komentar tidak disertakan. Daftar kosong bukan jaminan bahwa dokumen tidak mengandung revisi. Untuk membaca masukan tertulis, gunakan [pengekstrak komentar Word](/id/tools/word-comment-extractor/).

## Bisakah perubahan yang sudah diterima dipulihkan?

Setelah Anda menerima atau menolak perubahan lalu menyimpan dokumen, Word biasanya menghapus catatan revisi tersebut. Jika Anda masih memiliki kedua draf, [bandingkan dokumen Word](/id/tools/compare-word-documents/) untuk melihat perbedaan redaksinya. Untuk membuat salinan terpisah yang siap dibagikan, lihat opsi di [pembersih dokumen Word](/id/tools/word-document-cleaner/).

Sebagai pengaman, kolom CSV yang dapat dibaca sebagai rumus oleh aplikasi lembar bentang mungkin diawali tanda petik tunggal. File hasil ekspor dapat memuat teks yang dihapus dan nama peninjau. Periksa isinya sebelum dibagikan.
