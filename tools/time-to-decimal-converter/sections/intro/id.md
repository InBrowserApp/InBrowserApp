## Mengubah lembar waktu menjadi jam desimal

Tempel satu durasi per baris. Jam dan menit, waktu dengan detik, dan jam desimal dapat dicampur dalam satu kolom. Salin salah satu kolom hasil ke spreadsheet. Baris kosong tetap di tempat dan setiap baris dikonversi terpisah.

Contohnya **7:30 adalah 7,5 jam** karena 30 menit setengah jam. Memasukkan 7,30 sebagai desimal berarti 7 jam 18 menit. Titik dua memisahkan satuan waktu; tanda desimal menunjukkan pecahan jam.

## Cara mengonversi kedua arah

- Waktu ke desimal: bagi menit dengan 60 dan detik dengan 3.600, lalu tambahkan ke jam. Untuk `2:15:36`, hasilnya `2 + 15/60 + 36/3600 = 2,26` jam.
- Desimal ke waktu: kalikan 3.600 dan bulatkan ke detik terdekat. Sebanyak 7,25 jam adalah 26.100 detik atau `7:15:00`.
- Giliran panjang dan koreksi: `27:15` menjadi 27,25 jam dan pengurangan `-0:30` menjadi −0,5 jam. Gunakan format waktu berlalu `[h]:mm:ss` di spreadsheet untuk jam di atas 24.

## Pembulatan untuk penagihan dan gaji

Kolom desimal memakai maksimal jumlah tempat yang dipilih. Empat tempat mempertahankan detik utuh saat dikonversi kembali. Dengan dua tempat, satu menit dibulatkan menjadi 0,02 jam, yang kembali menjadi 72 detik. Kolom waktu selalu memakai masukan asli.

Untuk total gunakan [penjumlah waktu](/id/tools/time-adder/) sebelum pembulatan. Untuk waktu mulai dan selesai dengan istirahat gunakan [kalkulator jam kerja](/id/tools/work-hours-calculator/).
