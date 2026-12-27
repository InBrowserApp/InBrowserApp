## Bagaimana mengonversi 4–20 mA menjadi nilai proses?

Masukkan nilai yang dikonfigurasi pada 4 mA dan 20 mA pada pemancar linear. Pilih besaran yang diketahui dan masukkan pembacaannya. Dua nilai lainnya langsung diperbarui. Satuan opsional memberi label pada pembacaan dan lima titik kalibrasi. Mengubah label tidak mengonversi satuan.

Untuk pemancar suhu yang diatur pada −50 °C pada 4 mA dan 150 °C pada 20 mA, arus terukur 12 mA berada di tengah rentang. Suhunya 50 °C. Di sini 4 mA menunjukkan awal rentang meskipun suhunya di bawah nol.

## Bagaimana mencari arus yang diharapkan?

Rentang arus adalah 16 mA. Jika `A` dan `B` adalah nilai pada 4 dan 20 mA, fraksi rentangnya `f = (I − 4) / 16` untuk arus dalam mA. Nilai proses adalah `A + f × (B − A)`. Untuk menghitung balik dari pembacaan `x`, gunakan `f = (x − A) / (B − A)` dan `I = 4 + 16 × f`.

Dalam contoh suhu, 100 °C adalah 75% rentang sehingga arus yang diharapkan 16 mA. Rentang menurun juga didukung. Untuk 10 bar pada 4 mA dan 0 bar pada 20 mA, 8 mA menghasilkan 7.5 bar.

## Memeriksa pemancar atau masukan PLC

Salin tabel untuk membandingkan pembacaan yang diharapkan pada 4, 8, 12, 16 dan 20 mA dengan tampilan atau PLC. Jika mengukur tegangan pada resistor yang diketahui, gunakan [hukum Ohm](/id/tools/ohms-law-calculator/) terlebih dahulu. Misalnya 3 V pada 250 Ω menghasilkan 12 mA.

Nilai di luar rentang dihitung dengan ekstrapolasi. Perangkat dapat membatasi keluaran atau memberi sinyal gangguan, jadi periksa dokumentasinya sebelum menafsirkan pembacaan. Perhitungan ini mengasumsikan sinyal linear. Pada sinyal tekanan diferensial yang masih memerlukan akar kuadrat, persentase rentang tekanan bukan persentase aliran. Untuk rentang sinyal linear lain gunakan [interpolasi linear](/id/tools/linear-interpolation-calculator/).
