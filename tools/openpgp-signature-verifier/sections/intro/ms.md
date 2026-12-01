## Cara mengesahkan tandatangan fail PGP atau GPG

Pilih fail yang dimuat turun, kemudian pilih **Tandatangan terpisah** yang sepadan. Nama fail tandatangan lazimnya berakhir dengan `.asc`, `.sig` atau `.gpg`. Gunakan **Kunci awam** untuk memilih fail kunci awam penerbit atau tampal teks berformat ASCII-armored. Pilih **Sahkan tandatangan**. Pelayar memproses ketiga-tiga input secara setempat.

## Cari tandatangan yang sepadan dengan fail

Tandatangan terpisah ialah fail OpenPGP berasingan, seperti `release.tar.gz.asc` di sebelah `release.tar.gz`. Pilih kedua-dua fail bagi keluaran dan platform yang sama. Contohnya, arahan GnuPG yang sepadan ialah `gpg --verify release.tar.gz.asc release.tar.gz`. Tandatangan mod teks menormalkan penghujung baris semasa pengesahan. Gunakan muat turun asal seperti yang diberikan.

## Semak penandatangan dan cap jari kunci awam

Tandatangan sah sepadan dengan fail dan kunci awam yang diberikan. Bandingkan cap jari kunci awam dengan cap jari yang diterbitkan melalui sumber yang anda percayai. Jika tiada kunci awam yang sepadan, dapatkan kunci yang digunakan untuk menandatangani keluaran itu. Jika pengesahan gagal dengan kunci yang dijangka, pastikan fail muat turun dan tandatangan terpisah sepadan.
