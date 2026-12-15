## Cara mengekstrak tautan dari teks

Tempel isi percakapan, buletin, atau catatan Markdown ke kolom **Teks sumber**. Alat ini menampilkan satu alamat web per baris sesuai urutan kemunculannya dalam teks. Semua proses berlangsung di browser tanpa membuka tautan. Daftar langsung diperbarui saat Anda mengubah teks sumber.

Misalnya, dari `Baca [panduan ini](https://example.org/guide).` Anda mendapatkan `https://example.org/guide`. Jika Anda memilih **Coba contoh**, alamat itu muncul dua kali sehingga ada 3 tautan yang ditemukan. Saat **Hapus duplikat** aktif, hanya kemunculan pertama setiap alamat yang ditampilkan. Jadi, daftar berisi 2 URL. Nonaktifkan opsi ini untuk menampilkan semua tautan, misalnya saat memeriksa seberapa sering suatu sumber dirujuk.

## Alamat apa saja yang masuk dalam daftar?

Alat ini mencari alamat yang diawali `http://`, `https://`, atau `www.`. Alamat email, jalur relatif seperti `/guide`, dan nama domain tanpa awalan seperti `example.org` tidak disertakan. Saat menyalin dari halaman web, pastikan Anda juga menyalin alamat tautannya. Teks seperti “Baca selengkapnya” saja tidak memuat URL yang bisa diekstrak.

Tanda baca di sekitar tautan dan tanda kurung penutup yang tidak berpasangan biasanya diabaikan. Tanda kurung di dalam tautan seperti `https://example.org/wiki/Paris_(Texas)` tetap dipertahankan. Dalam teks biasa, batas akhir sebuah URL terkadang sulit ditentukan. Jika titik atau tanda tanya terakhir merupakan bagian dari alamat, cocokkan dengan teks sumber sebelum menggunakan daftar.

## Menyalin tautan atau menyimpan file teks

Pilih **Salin URL** untuk menyalin daftar yang ditampilkan ke papan klip agar bisa ditempel ke spreadsheet atau dokumen. Pilih **Unduh TXT** untuk menyimpan daftar yang sama sebagai file teks UTF-8. Kedua tindakan ini tidak mengubah teks sumber.

Alamat tetap ditulis persis seperti aslinya, termasuk parameter kueri dan fragmen. Misalnya, `www.example.org/news?id=7#today` tetap memuat ID artikel dan bagian halaman yang dituju. Perbedaan huruf besar dan kecil, parameter, atau garis miring di akhir alamat membuat dua tautan dihitung terpisah.

Untuk menghapus tag kampanye dari tautan yang diawali `http://` atau `https://`, gunakan [Penghapus Parameter Pelacakan URL](/id/tools/url-tracking-cleaner/). Alamat yang langsung diawali `www.` tetap seperti semula. Untuk memeriksa bagian-bagian dari satu URL lengkap, buka [Parser dan Builder URL](/id/tools/url-parser-builder/).
