## Cara mencari sandaran sesi Firefox

Jika Firefox dibuka tanpa tab anda, cuba **Sejarah → Pulih Sesi Dahulu** terlebih dahulu. Jika anda mempunyai sandaran dan mahu mengekalkan tetingkap semasa, anda boleh mengekstrak alamat yang disimpan sebagai penanda halaman. Alat ini membaca fail pilihan anda tanpa mengubah profil Firefox.

Pada komputer, masukkan `about:support` dalam Firefox dan buka folder profil. Di dalam `sessionstore-backups`, cari fail seperti `recovery.jsonlz4`, `recovery.baklz4` dan `previous.jsonlz4`. Apabila Firefox ditutup, anda juga mungkin menemui `sessionstore.jsonlz4` dalam folder profil. Salin fail ke tempat yang selamat sebelum memulakan semula Firefox kerana sesi baharu boleh menulis ganti sandaran.

## Tab manakah yang boleh diekstrak pautannya?

Pilih satu salinan sandaran atau fail sesi Firefox dalam format JSON yang tidak dimampatkan. Pratonton memaparkan sehingga 20 tab. Setiap tetingkap yang disimpan mendapat folder bernombor seperti `Firefox 1`. Jika anda melawati halaman A, B dan C dalam satu tab kemudian kembali ke B, hanya B dipaparkan. Jika dua tab memaparkan B, anda akan mendapat dua penanda halaman.

Fail eksport menyimpan pautan HTTP dan HTTPS mengikut turutan tab. Halaman dalaman, fail setempat dan URL yang mengandungi butiran log masuk dilangkau. Tab dan tetingkap yang sudah ditutup, tetingkap peribadi serta sejarah lain bagi setiap tab tidak disertakan. HTML tidak dapat memulihkan status log masuk, borang atau kumpulan tab.

## Buka halaman melalui pautan yang diekstrak

Muat turun `bookmarks.html`. Dalam Firefox, pilih **Urus Tandabuku → Import dan Sandaran → Import Tandabuku dari HTML**. Proses import menambah penanda halaman. Jika anda mengimport dua kali, penanda halaman pendua akan terhasil. Simpan sandaran dan fail HTML untuk kegunaan peribadi kerana tajuk halaman dan URL mungkin mengandungi maklumat peribadi.

Fail daripada `bookmarkbackups` mengandungi penanda halaman yang disimpan dan bukannya tab terbuka. Gunakan [penukar penanda halaman Firefox](/ms/tools/firefox-bookmarks-to-html-converter/) untuk fail tersebut. Untuk menghasilkan hamparan pautan yang diekstrak, tukar fail HTML yang dimuat turun dengan [penukar penanda halaman kepada CSV](/ms/tools/bookmarks-to-csv-converter/).
