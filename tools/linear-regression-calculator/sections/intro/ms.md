## Cari garis regresi bagi data berpasangan

Tampal dua lajur daripada hamparan ke dalam **Data X dan Y**, dengan X di lajur pertama dan Y di lajur kedua. Letakkan satu pasangan pada setiap baris. Pisahkan kedua-dua nilai dengan tab, ruang atau koma bertitik. Langkau tajuk lajur. X ialah pemboleh ubah peramal dan Y ialah pemboleh ubah respons.

Contoh menggunakan pasangan `(1, 3)`, `(2, 5)`, `(3, 7)` dan `(4, 8)`. Garis regresi kuasa dua terkecilnya ialah `ŷ = 1.7x + 1.5`. Kecerunan `1.7` bermaksud nilai ramalan Y meningkat 1.7 unit bagi setiap kenaikan satu unit X. Pintasan-Y `1.5` ialah nilai ramalan Y apabila `X = 0`.

## Fahami hasil regresi dan plot serakan

Kaedah kuasa dua terkecil biasa memilih garis yang meminimumkan jumlah kuasa dua residu menegak. Residu ialah nilai Y yang dicerap ditolak nilai Y daripada garis regresi. Plot serakan menunjukkan titik cerapan dan garis regresi dalam julat X yang dicerap. Bandingkan titik dengan garis untuk melihat sejauh mana titik mengikut garis itu.

R² ialah bahagian variasi Y yang dicerap dan diterangkan oleh garis regresi dengan pintasan. Dalam contoh ini, R² kira-kira `0.98`. Jika semua nilai Y sama, garis regresi mendatar dan R² tidak tertakrif. Jika semua nilai X sama, tiada satu garis regresi unik dalam bentuk ini.

## Ramalkan nilai Y

Masukkan **Nilai X** untuk mengira Y daripada persamaan regresi. Pada `X = 4`, contoh memberikan nilai ramalan Y sebanyak `8.3`. Nilai cerapan pada titik itu ialah `8`, jadi residunya ialah `−0.3`. Ramalan di luar julat X yang dicerap ialah ekstrapolasi dan mungkin kurang boleh dipercayai.
