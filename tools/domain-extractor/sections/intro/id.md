## Ekstrak domain dari kolom URL

Tempel satu alamat web per baris dari spreadsheet, daftar bookmark, atau laporan. Alat ini menghapus protokol, informasi login, port, jalur, kueri, dan fragmen. Kemunculan pertama setiap domain dipertahankan sesuai urutan sumber. Salin hasil ke kolom baru atau unduh sebagai berkas teks biasa.

Contohnya, `https://shop.example.co.uk/cart?id=42` dan `www.example.co.uk` menghasilkan satu domain, `example.co.uk`. Pertahankan subdomain untuk mendapatkan dua nama host, `shop.example.co.uk` dan `www.example.co.uk`. Nonaktifkan penghapusan duplikat untuk mempertahankan hasil yang berulang.

## Apa yang dimaksud dengan domain?

Hasil bawaan adalah domain yang dapat didaftarkan, kadang disebut domain akar. Domain ini mencakup akhiran publik dan satu label di sebelah kirinya. Jika hanya mengambil dua bagian terakhir nama host, semua situs dengan akhiran itu akan menghasilkan `co.uk`.

Public Suffix List yang disertakan juga mencakup akhiran privat. Misalnya, `alice.github.io` dan `bob.github.io` tetap menjadi situs terpisah. Hasil menggunakan huruf kecil. Nama internasional menggunakan [Punycode](/id/tools/unicode-punycode-converter/) ASCII, sehingga `bücher.de` menjadi `xn--bcher-kva.de`.

## Mengapa hasil lebih sedikit daripada baris masukan?

Alat ini menerima tautan HTTP dan HTTPS, alamat yang dimulai dengan `//`, serta nama host tanpa protokol yang dapat disertai jalur. Baris kosong, alamat email, alamat IP, nama host tidak valid, akhiran tanpa nama situs, dan akhiran yang tidak ada dalam daftar disertakan akan dilewati. Baris yang dilewati tidak meninggalkan tempat kosong, meskipun penghapusan duplikat dinonaktifkan. Pemrosesan berlangsung di browser dan tidak memeriksa keberadaan situs.

Untuk tautan dalam paragraf, pertama [ekstrak URL dari teks](/id/tools/url-extractor/). Untuk kode sumber halaman, gunakan [ekstraktor tautan HTML](/id/tools/html-link-extractor/).
