## Cara memeriksa tautan Markdown dalam folder

Pilih folder repositori atau dokumentasi yang berisi file Markdown beserta aset yang ditautkan. Alat ini memeriksa tautan dan gambar di Markdown, termasuk tautan referensi dan tautan ke judul di file yang sama. Buka file asal yang tercantum untuk setiap masalah, lalu temukan dan perbaiki tautannya. Alat ini membaca file yang dipilih langsung di browser.

## Cara kerja jalur relatif dan tautan judul

Tautan seperti `../images/logo.png` ditafsirkan relatif terhadap lokasi file Markdown yang memuatnya. Jalur yang diawali / ditafsirkan dari folder yang dipilih, mengikuti aturan tautan repositori GitHub. Untuk tujuan berupa file Markdown, alat ini memeriksa jangkar judul bergaya GitHub, termasuk akhiran untuk judul berulang. URL eksternal dilewati. Untuk file selain Markdown, alat ini memeriksa keberadaan file.

## Cara memperbaiki tautan Markdown yang rusak

Periksa ejaan serta huruf besar dan kecil pada nama file dan folder. Gunakan `%20` untuk spasi dalam tujuan tautan. Jika judul tidak ditemukan, cocokkan bagian setelah `#` dengan judul di file Markdown tujuan. Jika tautan mengarah ke luar folder yang dipilih, pilih folder induk proyek yang memuat tujuan itu dan periksa kembali.
