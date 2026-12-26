## Ubah baris spreadsheet menjadi penanda tempat Google Earth

Buka file CSV atau TSV UTF-8, atau tempel sel dari Excel atau Google Sheets. Periksa pemisah, judul kolom, dan bidang terpilih. Setiap baris data yang tidak kosong menjadi satu penanda tempat. Hanya kolom terpilih yang diekspor dan pemrosesan tetap di browser.

Gunakan derajat desimal WGS 84; selatan dan barat negatif. Tanpa judul, letakkan lintang pertama dan bujur kedua. Untuk koma desimal gunakan tab atau titik koma antar kolom. Misalnya, baris `48.8583,2.2945` menjadi `2.2945,48.8583` dalam KML karena bujur didahulukan dalam file.

## Nama, deskripsi, dan jalur

Pilih kolom nama untuk label setiap titik dan kolom deskripsi untuk teks biasa dalam balon informasinya. Ketinggian opsional dalam meter di atas permukaan laut. Ketinggian kosong menempatkan titik di tanah.

Pilih opsi jalur untuk menghubungkan setidaknya dua titik sesuai urutan baris. Garis mengikuti tanah dan mengabaikan ketinggian titik; garis tidak mengikuti jalan. Perbaiki kesalahan pertama yang dilaporkan sebelum mengunduh. Pratinjau menampilkan hingga lima titik, sedangkan file unduhan mencakup semuanya.

Buka file di Google Earth atau [penampil KML](../kml-viewer/). Untuk konversi balik gunakan [KML ke CSV](../kml-to-csv-converter/). Untuk perangkat GPS, coba [CSV ke GPX](../csv-to-gpx-converter/).
