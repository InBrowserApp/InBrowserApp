## Gabungkan ikon SVG menjadi satu sprite

Pilih dua atau lebih fail SVG, atau cuba contoh yang disediakan. Penjana meletakkan setiap ikon dalam elemen `<symbol>` dan mencadangkan ID simbol yang unik berdasarkan nama fail. ViewBox dan nisbah bidang setiap ikon dikekalkan. Nama rujukan dalaman ditukar supaya gradien, topeng dan laluan klip setiap ikon kekal berasingan. Semak pratonton dan alih keluar ikon yang tidak mahu disertakan.

## Muat turun sprite dan guna semula ikon dalam HTML

Muat turun `sprite.svg` dan letakkan fail pada laman web yang sama dengan HTML anda. Gunakan butang salin di sebelah ikon untuk mendapatkan elemen `<svg>` dengan rujukan `<use>` seperti `sprite.svg#home`. Laraskan laluan fail, lebar dan tinggi agar sesuai dengan halaman anda. Petikan kod yang disalin menandakan ikon sebagai hiasan. Jika ikon itu sendiri membawa makna, tambah label teks pada elemen SVG terluar dan buang `aria-hidden`.

## Sediakan SVG untuk set ikon yang boleh digunakan semula

Gunakan ikon SVG kendiri dengan `viewBox` atau dimensi yang dinyatakan dengan jelas. Anda boleh pindahkan peraturan CSS statik kepada elemen berkaitan sebagai gaya sebaris. Jika gaya bergantung pada kueri media atau interaksi, tukarkannya kepada atribut SVG statik atau gaya sebaris sebelum menambah ikon. Skrip, metadata penyunting dan HTML terbenam diabaikan. Fail diproses dalam pelayar anda.
