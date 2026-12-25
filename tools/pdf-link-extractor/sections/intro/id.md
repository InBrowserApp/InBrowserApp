## Cara mengekstrak tautan dari PDF

Pilih PDF untuk melihat alamat web di balik teks dan gambar yang dapat diklik. Cari domain atau sebagian jalur untuk mempersempit daftar. Salin satu URL, salin semua hasil dengan satu alamat per baris, atau unduh URL dan nomor halamannya sebagai CSV. Penyalinan dan ekspor mencakup hasil di luar baris yang terlihat.

Laporan mungkin menautkan kata “Baca studi” pada halaman 2 dan 7 ke `https://example.org/study`. Ekstraktor mencantumkan alamat itu sekali dengan kedua nomor halaman. Halaman dihitung dari 1 sesuai urutan file, termasuk sampul. Nomor halaman tercetak mungkin berbeda.

## Tautan apa yang muncul?

Alat membaca tujuan HTTP dan HTTPS dari anotasi tautan PDF. Pembaca PDF dapat menormalkan alamat, misalnya menambahkan garis miring di akhir domain. String kueri dan fragmen berbeda seperti `#results` tetap terpisah. Lompatan halaman internal, bookmark, tautan email, dan nomor telepon tidak disertakan.

Beberapa penampil otomatis menjadikan alamat tercetak dapat diklik. Jika PDF hanya berisi teks, gunakan [Ekstraktor Teks PDF](../pdf-text-extractor/) lalu [Ekstrak URL dari Teks](../url-extractor/). Pindaian tanpa lapisan teks mungkin memerlukan [PDF OCR](../pdf-ocr/) terlebih dahulu.

## Tinjau tujuan sebelum berbagi

Bandingkan alamat dengan label yang terlihat sebelum menerbitkan brosur atau mengirim laporan. PDF tetap di browser. Alat menampilkan tautan sebagai teks tanpa membuka atau memeriksa apakah tautan berfungsi. Periksa domain asing dan hapus token akses pribadi dari daftar yang dibagikan.
