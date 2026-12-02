## Bina rajah pemasaan digital

Pilih **Tambah isyarat** untuk menambah baris. Masukkan nama ringkas dan taip bentuk gelombang. Setiap aksara mewakili satu selang masa dengan tempoh yang sama. Letakkan setiap isyarat pada baris berasingan untuk membandingkan masa perubahannya pada satu paksi.

Pilih **Muatkan contoh** untuk melihat isyarat jam, data dan jabat tangan (handshake) dalam satu rajah. Ubah nama atau bentuk gelombang untuk melihat pratonton dikemas kini serta-merta. Gunakan **Buat asal** untuk memulihkan set isyarat sebelumnya selepas membuang baris atau memuatkan contoh.

## Baca dan edit keadaan bentuk gelombang

- `0` bermaksud aras logik rendah dan `1` bermaksud aras logik tinggi.
- `x` menandakan keadaan yang tidak diketahui. Rajah memaparkannya sebagai kawasan berlorek.
- `z` menandakan impedans tinggi. Rajah memaparkannya sebagai garisan putus-putus.
- `.` meneruskan keadaan sebelumnya selama satu selang masa. Jika aksara pertama ialah titik, keadaan awalnya tidak diketahui. Gunakan ruang untuk memisahkan bahagian bentuk gelombang supaya lebih mudah dibaca.

Dalam contoh, `DATA` menggunakan `x.0.1...z.`. Keadaannya tidak diketahui untuk dua selang masa pertama, kemudian berada pada aras rendah untuk dua selang masa dan aras tinggi untuk empat selang masa. Pada dua selang masa terakhir, isyarat berada dalam keadaan impedans tinggi. Bandingkan perubahan ini dengan `CLK`, yang berselang antara aras rendah dan tinggi pada setiap selang masa. Ubah satu aksara untuk melihat kesan mengalihkan peralihan pada rajah pemasaan.

## Eksport rajah pemasaan untuk dokumentasi

Pilih **Muat turun SVG** untuk menyimpan rajah vektor bagi dokumen, slaid atau nota reka bentuk. Pilih **Muat turun WaveJSON** untuk menyimpan nama isyarat dan jujukan keadaannya dalam JSON bagi kegunaan WaveDrom. Kedua-dua fail mengandungi isyarat dengan bentuk gelombang yang sah dan berisi, serta menggunakan selang masa yang sama seperti dalam pratonton.
