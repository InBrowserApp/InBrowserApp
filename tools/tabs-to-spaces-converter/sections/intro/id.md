## Cara mengubah tab menjadi spasi

Tempel kode dan samakan lebar tab dengan editor. Opsi **Hanya indentasi** hanya mengubah spasi dan tab sebelum karakter lain pertama di tiap baris. Tab di dalam komentar, teks, dan kolom data tetap utuh. Nonaktifkan opsi ini untuk mengubah tab antarkolom laporan teks biasa.

Dengan fon monospace, kedua teks bisa terlihat sama. Periksa jumlah tab yang berubah di bawah hasil. Salin teks atau unduh berkas UTF-8. Peramban menyeragamkan akhir baris menjadi LF.

## Mengapa satu tab bisa menjadi kurang dari empat spasi?

Pada lebar 4, posisi tab ada di kolom 4, 8, 12, dan seterusnya, dihitung dari nol. Tab maju ke posisi berikutnya. `→` mewakili satu tab dan `·` satu spasi.

- `→item` menjadi `····item`.
- `··→item` juga menjadi `····item` karena dua kolom sudah terisi.
- Tanpa batasan indentasi, `name→42` menjadi `name····42`. Tab maju dari kolom 4 ke 8.

## Mengubah spasi kembali menjadi tab

Pilih **Spasi ke tab** untuk mempersingkat deretan spasi biasa. Pada lebar 4, enam spasi di awal baris menjadi satu tab dan dua spasi. Spasi tunggal antarkata tetap ada. Saat tab diuraikan lagi, posisi kolom kembali sama meski kombinasi karakternya bisa berbeda.

Setiap titik kode Unicode dihitung satu kolom. Terminal mungkin menampilkan karakter lebar, emoji, dan tanda gabung secara berbeda. Input diproses sebagai teks biasa. Periksa literal string, berkas berpemisah tab, dan perintah Makefile sebelum menyimpan karena tab bisa memiliki arti khusus.

[Temukan karakter tak terlihat](../unicode-invisible-character-checker/) atau [hapus spasi berlebih](../remove-extra-spaces/) dalam paragraf.
