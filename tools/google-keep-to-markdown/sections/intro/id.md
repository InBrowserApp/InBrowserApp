## Ekspor catatan Google Keep dengan Google Takeout

Di Google Takeout, batalkan pilihan semua produk, pilih Keep, lalu minta ekspor ZIP. Unduh arsip dan buka di sini. Anda juga dapat memilih file JSON satu per satu dari folder Keep yang telah diekstrak. ZIP adalah pilihan terbaik jika catatan berisi gambar atau rekaman suara.

Cari berdasarkan judul untuk memeriksa catatan, lalu salin Markdown atau unduh satu file `.md`. Unduh ZIP untuk seluruh kelompok. Pencarian hanya mengubah pratinjau. File diproses secara lokal di browser Anda.

## Isi Markdown

Setiap catatan mendapat nama file bernomor agar catatan dengan judul sama tetap terpisah. Judul menjadi heading. Item yang dicentang menjadi `- [x] Berkemas` dan yang belum dicentang menjadi `- [ ] Berkemas`. Daftar centang mempertahankan urutan dalam ekspor JSON. Label, tanggal UTC yang tersedia, serta status disematkan atau diarsipkan muncul di front matter YAML.

Catatan yang diarsipkan disertakan. Catatan di sampah dan rekaman yang tidak terbaca dilewati. Konverter menggunakan teks biasa dan data daftar centang. Format kaya, pengingat, kolaborator, dan izin berbagi tidak ikut dipindahkan.

## Pindahkan file ke Obsidian

Ekstrak ZIP yang diunduh ke folder dalam vault Anda. Letakkan folder `media` di samping file Markdown agar tautan relatif berfungsi. Gambar dan rekaman audio yang didukung harus berada dalam folder arsip yang sama dengan catatannya. File JSON terpisah hanya berisi rujukan ke lampiran, bukan isinya.

Periksa jumlah sebelum menghapus file asli. Jika lampiran hilang, cari di bagian lain ekspor Takeout. Setelah menata ulang folder, Anda dapat menggunakan [Pemeriksa Tautan Lokal Markdown](../markdown-local-link-checker/) atau [Pratinjau Markdown](../markdown-previewer/) untuk memeriksa catatan.
