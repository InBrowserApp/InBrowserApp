## Ubah Plus Code ke koordinat GPS

Plus Code atau Open Location Code menunjukkan area persegi panjang. Kode ini dapat menggambarkan pintu pengiriman atau tempat bertemu tanpa alamat jalan. Tempel kode lengkap dengan tanda plus untuk memperoleh pusat dan kedua sudut. Koordinat tetap di browser.

Contohnya `8FVC2222+22` berpusat di `47.0000625, 8.0000625`. Angka pertama lintang dan kedua bujur. Semua titik dalam sel memiliki kode sama sehingga penguraian tidak memulihkan bacaan GPS awal.

## Cara memakai Plus Code pendek

Alamat lokal mungkin hanya menampilkan `2222+22` diikuti nama tempat. Masukkan kodenya saja lalu berikan titik dekat seperti `47, 8` pada contoh ini. Konverter memulihkan awalan dengan mencari sel cocok terdekat dan tidak mencari nama tempat.

Kode pendek yang sama dapat merujuk banyak lokasi. Acuan jauh dapat memberikan hasil salah. Periksa koordinat hasil dan bagikan kode lengkap jika penerima berada di tempat lain.

## Pilih presisi

Untuk membuat kode masukkan lintang dan bujur dalam derajat desimal. Untuk derajat, menit, dan detik gunakan [konverter koordinat](/id/tools/dms-coordinate-converter/) terlebih dahulu. Dengan koma desimal masukkan `47,0000625; 8,0000625`.

Panjang bawaan 10 karakter tidak termasuk tanda plus. Sel sekitar 14 meter tinggi dan hingga 14 meter lebar di khatulistiwa. Karakter ke-11 membagi sel menjadi lima baris dan empat kolom. Digit tambahan tidak meningkatkan akurasi sensor GPS. [Spesifikasi Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) menetapkan hingga 15 karakter signifikan. Untuk kisi lain gunakan [konverter Geohash](/id/tools/geohash-encoder-decoder/).
