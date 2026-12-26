## Cara membuat latar CSS berulang

Pilih pola dan atur jaraknya. Untuk titik, ubah diameternya. Untuk kisi atau garis, ubah lebar garis. Gunakan pemilih warna atau tempel warna heksadesimal. Salin CSS dan letakkan deklarasinya dalam aturan seperti `.card { … }`.

Misalnya, pilih Kisi, atur jarak ke 24 px dan lebar garis ke 1 px. Hasilnya seperti kertas kotak dengan garis setiap 24 piksel CSS di kedua arah. Menggandakan jarak menjadi 48 px tidak mengubah ketebalan garis.

## Bagaimana pola berulang?

Gradien radial membuat titik. Titik berselang-seling menggunakan dua lapisan yang digeser. Dua gradien linear yang tegak lurus membentuk kisi. Garis berulang sepanjang sumbu gradien, sehingga perubahan sudut juga mengubah arah garis. Papan catur menggunakan gradien kerucut dengan empat kuadran. Persegi 16 px memerlukan ubin 32 × 32 px untuk mengulang kedua warna.

Browser menggambar pola ini tanpa mengunduh gambar. Properti singkat `background` menggantikan pengaturan latar sebelumnya pada elemen yang sama. Untuk peralihan warna yang berkesinambungan, coba [generator gradien CSS](../css-gradient-generator/).

## Bisakah pola diletakkan di atas foto?

Pilih latar transparan agar celah tetap transparan. Pratinjau menampilkan pola di atas permukaan terang dan gelap. Hanya pola yang masuk ke CSS. Untuk mempertahankan foto yang ada, letakkan pola pada elemen overlay terpisah di atasnya.

Gunakan [pemilih warna](../color-picker/) untuk mencocokkan warna merek. Untuk teks di atas pola, [periksa kontras](../color-contrast-checker/) terhadap kedua warna. Area berwarna solid di belakang teks dapat membantu jika salah satu warna terlalu mirip dengan warna teks.
