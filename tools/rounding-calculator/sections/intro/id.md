## Bulatkan satu kolom angka

Tempel satu angka per baris dan pilih jumlah tempat desimal. Gunakan nol tempat untuk bilangan bulat. Dengan dua tempat, `7,5` menjadi `7,50`. Salin hasil ke spreadsheet dalam urutan yang sama. Baris kosong tetap di tempatnya.

## Bulatkan ke kelipatan

Pilih langkah `10` untuk membulatkan ke puluhan, atau `0,05` untuk harga dalam kenaikan lima sen. Dengan aturan default, `2,975` tepat di tengah antara `2,95` dan `3,00` dan dibulatkan ke `3,00`. Kalkulator membandingkan nilai desimal secara tepat, sehingga aproksimasi floating-point tidak mengubah hasil nilai tengah.

## Apa yang terjadi pada nilai tengah atau di bawah nol?

Pada dua tempat desimal, pembulatan nilai tengah menjauhi nol menghasilkan `1,01` untuk `1,005` dan `-1,01` untuk `-1,005`. Pembulatan nilai tengah ke genap memilih kelipatan langkah yang genap, menghasilkan `1,00` dan `-1,00` di sini.

Saat membulatkan `-2,7` ke bilangan bulat, pembulatan naik menghasilkan `-2` dan turun menghasilkan `-3`. Pembulatan menuju nol membuang pecahan untuk kedua tanda.

Untuk pengukuran dengan presisi bergantung pada digit pertama bukan nol, gunakan [kalkulator angka penting](../significant-figures-calculator/). Ubah pangkat sepuluh menjadi desimal biasa dengan [konverter notasi ilmiah](../scientific-notation-converter/).
