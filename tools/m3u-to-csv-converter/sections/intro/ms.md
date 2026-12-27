## Tukar senarai main kepada hamparan

Buka fail M3U atau M3U8 UTF-8 untuk menyemak sepuluh entri pertama. Muat turun CSV untuk menyusun trek mengikut tempoh, menyemak laluan pendua atau membandingkan kumpulan saluran dalam Excel atau LibreOffice. Setiap baris tidak kosong yang tidak bermula dengan `#` memberikan lokasi. Susunan dan entri berulang dikekalkan.

Contohnya jika `#EXTINF:183,Evening walk` diikuti `Music/walk.flac`, baris mengandungi tajuk Evening walk, laluan relatif dan tempoh 183 saat. Laluan tanpa metadata meninggalkan tajuk dan tempoh kosong. Gunakan [penukar laluan M3U](/ms/tools/m3u-path-converter/) untuk mengemas kini nama folder selepas memindahkan fail.

## Medan IPTV manakah disertakan?

CSV menggunakan tujuh lajur. `title`, `location`, `group` dan `duration_seconds` diikuti `tvg-id`, `tvg-name` dan `tvg-logo`. Tajuk boleh mengandungi koma. Tempoh negatif seperti `-1` bermaksud panjang tidak diketahui dan membiarkan tempoh kosong. URL logo dieksport sebagai teks.

Penukar membaca `group-title` pada entri dan menyokong `#EXTGRP` untuk rangkaian saluran. Arahan kumpulan kosong atau tajuk kumpulan jelas menamatkan kumpulan sebelumnya. Pilihan pemain dan komen lain digugurkan. Manifes HLS dengan arahan `#EXT-X-` menerangkan strim dan tidak boleh ditukar di sini. Saluran dalam senarai biasa masih boleh menunjuk ke URL HLS.

## Buka CSV dalam Excel

Import CSV sebagai UTF-8 dengan pemisah koma. Tetapkan lajur ID dan lokasi sebagai teks untuk mengekalkan sifar di hadapan dan mengelakkan penukaran automatik. Sel seperti formula dilindungi dengan apostrof. Semak laluan peribadi dan token akses sebelum berkongsi. Fail kekal dalam pelayar dan alamat media tidak dihubungi.

Gunakan [editor CSV](/ms/tools/csv-editor/) untuk membuang lajur sensitif atau [penukar CSV kepada XLSX](/ms/tools/csv-to-xlsx-converter/) untuk mencipta buku kerja.
