## Cara menukar tab kepada ruang

Tampal kod dan samakan lebar tab dengan tetapan editor. Pilihan **Inden sahaja** menukar ruang dan tab sebelum aksara lain yang pertama pada setiap baris. Tab dalam komen, teks dan medan data dikekalkan. Matikan pilihan ini untuk menukar tab antara lajur laporan teks biasa.

Dengan fon lebar tetap, kedua-dua teks mungkin kelihatan sama. Semak bilangan tab yang berubah di bawah hasil. Salin teks atau muat turun fail UTF-8. Pelayar menyeragamkan akhir baris kepada LF.

## Mengapa satu tab boleh menjadi kurang daripada empat ruang?

Pada lebar 4, hentian tab berada di lajur 4, 8, 12 dan seterusnya, dikira dari sifar. Tab bergerak ke hentian seterusnya. `→` mewakili satu tab dan `·` satu ruang.

- `→item` menjadi `····item`.
- `··→item` juga menjadi `····item` kerana dua lajur sudah diisi.
- Tanpa had inden, `name→42` menjadi `name····42`. Tab bergerak dari lajur 4 ke 8.

## Menukar ruang kembali kepada tab

Pilih **Ruang kepada tab** untuk memendekkan turutan ruang biasa. Pada lebar 4, enam ruang di awal baris menjadi satu tab dan dua ruang. Ruang tunggal antara perkataan kekal. Apabila tab dikembangkan semula, kedudukan lajur dipulihkan walaupun gabungan aksara mungkin berubah.

Setiap titik kod Unicode dikira sebagai satu lajur. Terminal mungkin memaparkan aksara lebar, emoji dan tanda gabungan secara berbeza. Input diproses sebagai teks biasa. Semak literal rentetan, fail berpisah tab dan arahan Makefile sebelum menyimpan kerana tab mungkin membawa makna khas.

[Cari aksara tersembunyi](../unicode-invisible-character-checker/) atau [buang ruang berlebihan](../remove-extra-spaces/) dalam perenggan.
