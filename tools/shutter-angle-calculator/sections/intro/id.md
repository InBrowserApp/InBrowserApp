## Konversi sudut rana dan kecepatan rana

Pilih laju bingkai perekaman kamera. Masukkan sudut rana untuk mendapatkan waktu pencahayaan, atau pilih kecepatan rana dan masukkan pecahan seperti `1/50` untuk mendapatkan sudutnya. Perbandingan menunjukkan cara mempertahankan sudut yang sama saat laju bingkai berubah. Jika kecepatan tepatnya tidak tersedia, pilih pengaturan kamera terdekat dan periksa sudut sebenarnya.

Rana putar pada kamera film mengekspos setiap bingkai melalui bukaan yang diukur dalam derajat. Kamera digital memakai konvensi yang sama untuk menyatakan bagian dari interval setiap bingkai yang menerima cahaya.

- Waktu pencahayaan dalam detik = sudut rana ÷ (360 × bingkai per detik).
- Sudut rana = waktu pencahayaan dalam detik × bingkai per detik × 360.

Pada 24 fps, `1/50` detik menghasilkan 172,8°. Pada 25 fps, kecepatan yang sama menghasilkan 180°. Sudut 360° mencakup satu interval bingkai penuh dan menjadi batas atas perhitungan ini. Pembacaan kamera dapat membatasi pencahayaan terpanjang yang tersedia.

## Apa arti aturan rana 180°?

Pada 180°, rana terbuka selama setengah interval setiap bingkai. Pada 24 fps waktunya `1/48` detik, sekitar 20,83 ms. Pada 60 fps waktunya `1/120` detik. Jika merekam pada 120 fps dan memutar pada 24 fps untuk gerak lambat, gunakan **120 fps** di kalkulator. Rana 180° memerlukan `1/240` detik.

Sudut lebih kecil mengurangi buram gerak dan cahaya yang masuk. Pada laju bingkai sama, sudut lebih besar menghasilkan lebih banyak buram. Aturan 180° adalah titik awal. Uji di bawah pencahayaan sebenarnya karena peredupan LED dan lampu listrik dapat menyebabkan kedipan bahkan pada 180°.

## Laju bingkai pecahan

Prasetel 23,976, 29,97, dan 59,94 fps menggunakan `24000/1001`, `30000/1001`, dan `60000/1001` fps. Laju bingkai kustom menggunakan angka yang Anda masukkan. Misalnya, 180° pada prasetel 23,976 menghasilkan sekitar `1/47,952` detik.

Gunakan [kalkulator kode waktu SMPTE](/id/tools/timecode-calculator/) untuk mengubah nomor bingkai menjadi posisi pada linimasa. Jika gambar terlalu terang pada kecepatan rana pilihan Anda, [kalkulator filter ND](/id/tools/nd-filter-calculator/) menunjukkan jumlah cahaya yang diteruskan filter.
