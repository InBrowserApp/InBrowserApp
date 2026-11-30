## Periksa EPUB sebelum dibagikan atau diterbitkan

Pilih atau seret berkas `.epub` ke area pemilihan untuk memeriksa struktur dan isinya di browser. Validator ini mendukung EPUB 2 dan EPUB 3 serta memeriksa struktur arsip ZIP, metadata paket, urutan baca, navigasi, dan rujukan ke sumber daya seperti gambar. Anda bisa memeriksa naskah yang belum terbit tanpa mengunggahnya.

## Cara membaca laporan validasi

Tangani kesalahan fatal terlebih dahulu, lanjutkan dengan kesalahan lainnya, lalu tinjau peringatan. Setiap temuan memuat kode dan penjelasan, serta nama berkas, baris, dan kolom jika posisinya dapat diketahui. Rincian temuan ditampilkan dalam bahasa Inggris. Misalnya, jika laporan menunjuk ke rujukan gambar dalam `chapter.xhtml`, buka bab tersebut dan periksa jalur ke berkas gambarnya.

Unduh laporan JSON lengkap untuk dibagikan kepada penyunting atau disimpan sebagai catatan. Setelah memperbaiki berkas di editor buku digital, pilih **Periksa EPUB lain** untuk memeriksa salinan yang telah diperbaiki.

## Siapkan EPUB untuk distribusi

Laporan tanpa kesalahan atau peringatan berguna sebagai pemeriksaan awal. Alat ini menggunakan EPUBCheck-TS yang berjalan di browser. Untuk pemeriksaan kesesuaian standar secara formal, periksa persyaratan distributor dan jalankan [EPUBCheck resmi dari W3C](https://www.w3.org/publishing/epubcheck/).

Validasi memeriksa format EPUB. Tinjau aksesibilitas secara terpisah, lalu lihat tata letak dan urutan baca buku dengan [Pembaca EPUB](/{guide.stem}/tools/epub-reader/).
