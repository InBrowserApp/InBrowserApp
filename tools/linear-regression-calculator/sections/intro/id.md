## Cari garis regresi dari data berpasangan

Tempel dua kolom dari spreadsheet ke **Data X dan Y**, dengan X di kolom pertama dan Y di kolom kedua. Gunakan satu pasangan per baris. Pisahkan kedua nilai dengan tab, spasi, atau titik koma. Lewati judul kolom. X adalah variabel prediktor dan Y adalah variabel respons.

Contoh menggunakan pasangan `(1, 3)`, `(2, 5)`, `(3, 7)`, dan `(4, 8)`. Garis regresi kuadrat terkecilnya adalah `ŷ = 1,7x + 1,5`. Kemiringan `1,7` berarti nilai prediksi Y naik 1,7 satuan setiap kali X naik satu satuan. Intersep Y sebesar `1,5` adalah nilai prediksi Y saat `X = 0`.

## Baca hasil regresi dan diagram pencar

Metode kuadrat terkecil biasa memilih garis yang meminimalkan jumlah kuadrat residu vertikal. Residu adalah nilai Y yang diamati dikurangi nilai Y hasil regresi. Diagram pencar menunjukkan titik pengamatan dan garis regresi pada rentang X yang diamati. Bandingkan keduanya untuk melihat seberapa dekat titik-titik tersebut dengan garis.

R² adalah proporsi variasi Y yang diamati dan dapat dijelaskan oleh garis regresi dengan intersep. Pada contoh ini, R² sekitar `0,98`. Jika semua nilai Y sama, garis regresi mendatar dan R² tidak terdefinisi. Jika semua nilai X sama, tidak ada garis regresi tunggal dengan bentuk ini.

## Prediksi nilai Y

Masukkan **Nilai X** untuk menghitung Y dari persamaan regresi. Untuk `X = 4`, contoh menghasilkan prediksi Y sebesar `8,3`. Nilai yang diamati pada titik tersebut adalah `8`, sehingga residunya `−0,3`. Prediksi di luar rentang X yang diamati disebut ekstrapolasi dan bisa kurang andal.
