## Periksa paket fabrikasi PCB sebelum memesan

Buka paket ZIP yang akan Anda kirim ke produsen PCB, atau pilih beberapa file Gerber dan Excellon sekaligus. Penampil Gerber online menumpuk file sesuai koordinat hasil ekspornya. Biarkan garis tepi PCB terlihat, lalu tampilkan atau sembunyikan lapisan tembaga, masker solder, silkscreen, dan lubang bor untuk melihat kesesuaiannya. Gunakan **Paskan ke tampilan** untuk melihat gambar utuh, lalu perbesar dan geser untuk memeriksa pad atau lubang pemasangan.

## Periksa lapisan secara bersamaan

- **Garis tepi PCB** menunjukkan batas potong PCB. Bandingkan lebar dan tingginya dengan desain, lalu periksa potongan di bagian dalam.
- **Tembaga dan masker solder** menunjukkan pola tembaga dan bukaan masker. Bandingkan keduanya pada sisi yang sama untuk memeriksa pad yang terbuka.
- **Silkscreen** menunjukkan penanda seperti kode referensi komponen dan simbol polaritas. Tampilkan atau sembunyikan lapisan ini dan masker solder untuk melihat apakah ada tanda yang menimpa pad terbuka.
- **File bor Excellon** menunjukkan posisi lubang dan slot. Periksa apakah lubang via berada pada pad dan lubang pemasangan berada di posisi yang dimaksud. Gunakan **Cerminkan tampilan** untuk memeriksa sisi sebaliknya dengan tetap menjaga keselarasan antarlapisan.

Coba PCB contoh untuk melihat bagaimana tanda bor, tembaga, dan garis tepi saling bertumpuk sebelum membuka file Anda.

## Ekspor Gerber dan file bor dengan titik asal yang sama

Gunakan Gerber Extended (RS-274X atau X2) untuk gambar lapisan dan Excellon untuk data pengeboran. Saat mengekspor kedua set dari editor PCB, gunakan titik asal yang sama. Jika posisi lubang tampak bergeser atau skalanya berbeda, periksa titik asal, satuan, dan format koordinat ekspor, lalu buka kembali file yang sudah diperbarui. Koordinat Excellon dalam bentuk desimal menghindari ambiguitas saat header file bor tidak menyebutkan jumlah digit koordinat.

Gunakan pratinjau ini untuk memeriksa gambar hasil ekspor. Jalankan pemeriksaan aturan desain di editor PCB dan gunakan pemeriksaan dari produsen untuk memastikan persyaratan fabrikasinya terpenuhi.

[Alur kerja Penampil Gerber KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Dokumentasi format Gerber dari Ucamco](https://www.ucamco.com/en/gerber)
