## Cara memverifikasi tanda tangan berkas PGP atau GPG

Pilih berkas yang diunduh, lalu pilih **Tanda tangan terpisah** yang sesuai. Nama berkas tanda tangan biasanya berakhir dengan `.asc`, `.sig`, atau `.gpg`. Gunakan **Kunci publik** untuk memilih berkas kunci publik penerbit atau menempel teks berformat ASCII-armored. Pilih **Verifikasi tanda tangan**. Peramban memproses ketiga masukan secara lokal.

## Temukan tanda tangan yang sesuai dengan berkas

Tanda tangan terpisah adalah berkas OpenPGP tersendiri, seperti `release.tar.gz.asc` di samping `release.tar.gz`. Pilih kedua berkas untuk rilis dan platform yang sama. Misalnya, perintah GnuPG yang sesuai adalah `gpg --verify release.tar.gz.asc release.tar.gz`. Tanda tangan mode teks menormalkan akhir baris saat verifikasi. Gunakan unduhan asli sebagaimana disediakan.

## Periksa penandatangan dan sidik jari kunci publik

Tanda tangan yang valid cocok dengan berkas dan kunci publik yang diberikan. Bandingkan sidik jari kunci publik dengan sidik jari yang diterbitkan melalui sumber tepercaya. Jika tidak ada kunci publik yang cocok, dapatkan kunci publik yang digunakan untuk menandatangani rilis tersebut. Jika verifikasi gagal dengan kunci yang diharapkan, pastikan berkas unduhan dan tanda tangan terpisah saling cocok.
