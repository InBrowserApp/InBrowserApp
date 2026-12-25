## Adakah sesuatu versi memenuhi syarat kebergantungan npm?

Masukkan julat bagi kebergantungan biasa atau kebergantungan rakan setara dalam `package.json` tanpa tanda petikan yang mengapitnya. Tampal satu nombor versi lengkap pada setiap baris. Contohnya, `^1.2.3` menerima `1.2.3` dan `1.10.0` tetapi mengecualikan `2.0.0`. Antara tiga versi ini, versi sepadan yang tertinggi ialah `1.10.0`.

Penyemak menggunakan pustaka node-semver daripada npm dalam pelayar anda. Ia hanya menyemak versi yang anda masukkan, termasuk binaan persendirian. Ia tidak menghubungi daftar npm atau meramalkan versi yang akan dipasang berdasarkan fail kunci. Apabila anda menyalin versi yang sepadan, susunan asal dan metadata binaan dikekalkan. Jika dua versi mempunyai keutamaan yang sama, penyemak memilih versi yang disenaraikan dahulu.

## Cara membaca julat dengan caret, tilde dan syarat gabungan

- **Caret** membenarkan perubahan pada komponen di sebelah kanan komponen pertama yang bukan sifar. Contohnya, `^0.2.3` menerima `0.2.9` tetapi mengecualikan `0.3.0`.
- **Tilde** membenarkan kemas kini tampalan apabila nombor versi minor dinyatakan. Julat `~1.2.3` berakhir sebelum `1.3.0`.
- **Ruang** menggabungkan syarat. Untuk julat `>=1.2.0 <2.0.0`, kedua-dua syarat mesti dipenuhi. Gunakan `||` untuk memberikan pilihan, seperti dalam `1.x || 3.x`.
- **Tanda sempang** menetapkan julat yang merangkumi kedua-dua had apabila nombor versi ditulis lengkap, seperti dalam `1.2.3 - 2.0.0`. Gunakan `*` untuk menyemak semua versi stabil.

## Mengapakah versi prakeluaran dikecualikan?

npm biasanya melangkau versi prakeluaran. Julat `>=1.2.3-beta.1 <2.0.0` menerima `1.2.3-beta.2` tetapi melangkau `1.3.0-beta.1` kerana versi asasnya berbeza. Apabila julat diperluas, had atas seperti `<2.0.0-0` mengecualikan semua prakeluaran bagi versi utama seterusnya, termasuk yang paling awal.

Metadata binaan seperti `+build.7` tidak mempengaruhi susunan keutamaan versi. Teg seperti `latest` bukan nombor versi. Untuk memeriksa fail manifes, buka [Pemformat JSON](/ms/tools/json-formatter/). Untuk membandingkan kebergantungan dalam dua inventori perisian, gunakan alat [Bandingkan SBOM](/ms/tools/sbom-diff/).
