## Tukar kod SVG kepada komponen React

Tampal kod SVG daripada alat reka bentuk atau buka fail `.svg`. Cuba contoh untuk melihat cara kecerunan warna dan laluan berbingkai ditulis dalam React. Penukar mengekalkan `viewBox`, bentuk dan takrif SVG seperti kecerunan, topeng dan laluan klip. Nama atribut mengikut aturan React seperti `className`, `strokeWidth` dan `fillRule`. Perisytiharan CSS sebaris ditukar kepada objek `style`.

## Pilih JSX atau TSX dan gunakan komponen

Namakan komponen, contohnya `ArrowIcon`. Pilih JSX untuk JavaScript atau TSX untuk TypeScript dengan jenis props SVG yang ditetapkan. Salin kod atau muat turun fail `.jsx` atau `.tsx`. Komponen ini ialah eksport lalai. Import komponen ke dalam projek React anda, kemudian serahkan props seperti `className`, `width`, `height` atau `aria-label` kepada unsur SVG akar. Kod ini menggunakan transformasi JSX moden.

## Semak gaya terbenam dan rujukan

Penukaran berlaku dalam pelayar. Pratonton memaparkan SVG sebagai imej, jadi fon dan imej luaran mungkin tidak kelihatan. Skrip, pengendali peristiwa sebaris, metadata penyunting dan HTML terbenam dalam `foreignObject` dikeluarkan daripada komponen. ID setempat dan pemilih CSS dikekalkan. Gunakan nama unik untuk ID dan pemilih CSS jika beberapa SVG pada halaman yang sama menggunakan nama serupa, atau jika komponen yang menggunakan ID dipaparkan beberapa kali.
