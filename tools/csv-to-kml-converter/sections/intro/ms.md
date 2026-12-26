## Tukar baris hamparan kepada penanda tempat Google Earth

Buka fail CSV atau TSV UTF-8 atau tampal sel daripada Excel atau Google Sheets. Semak pemisah, tajuk lajur dan medan yang dipilih. Setiap baris data tidak kosong menjadi satu penanda tempat. Hanya lajur terpilih dieksport dan pemprosesan kekal dalam pelayar.

Gunakan darjah perpuluhan WGS 84; selatan dan barat adalah negatif. Tanpa tajuk, letakkan latitud dahulu dan longitud kedua. Untuk koma perpuluhan gunakan tab atau koma bernoktah antara lajur. Contohnya, baris `48.8583,2.2945` menjadi `2.2945,48.8583` dalam KML kerana longitud dahulu dalam fail.

## Nama, perihalan dan laluan

Pilih lajur nama untuk label setiap titik dan lajur perihalan untuk teks biasa dalam belon maklumatnya. Ketinggian adalah pilihan dan menggunakan meter di atas aras laut. Ketinggian kosong meletakkan titik di tanah.

Pilih pilihan laluan untuk menyambungkan sekurang-kurangnya dua titik mengikut susunan baris. Garis mengikuti tanah dan mengabaikan ketinggian titik; ia tidak mengikuti jalan. Betulkan ralat pertama yang dilaporkan sebelum memuat turun. Pratonton menunjukkan sehingga lima titik, manakala fail muat turun merangkumi semua titik.

Buka fail dalam Google Earth atau [pemapar KML](../kml-viewer/). Untuk penukaran songsang gunakan [KML kepada CSV](../kml-to-csv-converter/). Untuk peranti GPS, cuba [CSV kepada GPX](../csv-to-gpx-converter/).
