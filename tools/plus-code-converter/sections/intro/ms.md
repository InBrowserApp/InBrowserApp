## Tukar Plus Code kepada koordinat GPS

Plus Code atau Open Location Code mengenal pasti kawasan segi empat tepat. Ia boleh menerangkan pintu penghantaran atau tempat bertemu tanpa alamat jalan. Tampal kod penuh dengan tanda tambah untuk mendapatkan pusat dan kedua-dua sudut. Koordinat kekal dalam pelayar.

Contohnya `8FVC2222+22` berpusat pada `47.0000625, 8.0000625`. Nombor pertama ialah latitud dan kedua longitud. Semua titik dalam sel berkongsi kod, jadi nyahkod tidak memulihkan bacaan GPS asal.

## Cara menggunakan Plus Code pendek

Alamat setempat mungkin hanya menunjukkan `2222+22` diikuti nama tempat. Masukkan kod sahaja kemudian titik berdekatan seperti `47, 8` dalam contoh ini. Penukar memulihkan awalan dengan mencari sel sepadan terdekat dan tidak mencari nama tempat.

Kod pendek yang sama boleh merujuk banyak lokasi. Rujukan jauh boleh menghasilkan keputusan salah. Semak koordinat dipulihkan dan kongsi kod penuh jika penerima berada di tempat lain.

## Pilih ketepatan

Untuk menjana kod masukkan latitud dan longitud dalam darjah perpuluhan. Untuk darjah, minit dan saat gunakan [penukar koordinat](/ms/tools/dms-coordinate-converter/) dahulu. Dengan koma perpuluhan masukkan `47,0000625; 8,0000625`.

Panjang lalai 10 aksara tidak termasuk tanda tambah. Sel kira-kira 14 meter tinggi dan sehingga 14 meter lebar di khatulistiwa. Aksara ke-11 membahagikan sel kepada lima baris dan empat lajur. Digit tambahan tidak meningkatkan ketepatan sensor GPS. [Spesifikasi Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) menetapkan sehingga 15 aksara bererti. Untuk grid lain gunakan [penukar Geohash](/ms/tools/geohash-encoder-decoder/).
