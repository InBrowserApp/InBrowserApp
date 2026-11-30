## Perkirakan biaya filamen untuk cetak 3D

Setelah memproses model dengan slicer, masukkan total filamen yang digunakan dalam gram di **Filamen terpakai**. Gunakan total dari slicer untuk seluruh pekerjaan cetak, termasuk penyangga dan bahan yang terbuang saat pembilasan nosel (purge) jika slicer mencatatnya. Masukkan **Harga gulungan** yang Anda bayar dan **Berat bersih filamen per gulungan** yang tertera pada label. Untuk menghitung biaya filamen, kalikan harga gulungan dengan proporsi filamen yang terpakai.

Masukkan **Jumlah komponen** untuk membagi biaya berdasarkan jumlah komponen jadi pada pelat cetak. Jika ada beberapa komponen, gunakan perkiraan pemakaian filamen dan waktu untuk seluruh pelat. Gunakan mata uang yang sama untuk semua harga. Pilihan mata uang mengubah cara angka ditampilkan.

## Sertakan daya dan waktu pemakaian printer

Buka **Biaya listrik dan mesin**, lalu masukkan **Waktu cetak** dari slicer. Untuk memperkirakan biaya listrik, gunakan daya rata-rata printer dalam watt dan tarif per kilowatt-jam dari tagihan listrik. Kalikan daya rata-rata dengan waktu cetak dalam jam, lalu bagi dengan 1.000 untuk mendapatkan kilowatt-jam. Daya printer dapat berubah sesuai tahap pemanasan, bahan, dan suhu alas cetak. Alat pengukur daya yang dicolokkan ke stopkontak bisa membantu mencari rata-rata untuk pekerjaan cetak yang umum.

Jika Anda mencatat biaya keausan dan perawatan peralatan, masukkan biayanya untuk setiap jam printer beroperasi di **Biaya mesin per jam**. Untuk menentukan harga jual, hitung tenaga kerja, pengemasan, dan laba secara terpisah.

## Ikuti contoh perhitungan

Pilih **Coba contoh** untuk pekerjaan yang menggunakan 120 g filamen dari gulungan 1.000 g seharga 25. Biaya filamennya 3,00. Pada daya rata-rata 100 W, pencetakan empat jam menghabiskan 0,4 kWh. Dengan tarif 0,25 per kWh, biaya listriknya 0,10. Biaya mesin 0,50 per jam menambah 2,00. Totalnya 5,10, atau rata-rata 2,55 per komponen jika pelat cetak berisi dua komponen.

Untuk memeriksa hasil dari slicer dan jalur cetaknya, buka [Penampil G-code](../gcode-viewer/).
