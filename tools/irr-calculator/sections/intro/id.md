## Hitung tingkat pengembalian internal

Masukkan investasi awal sebagai jumlah positif. Kalkulator menganggapnya sebagai arus keluar pada waktu nol. Tempel arus kas bersih berikutnya secara berurutan, satu jumlah per baris, dengan mata uang yang sama. Gunakan tanda minus untuk pengeluaran tambahan dan masukkan `0` untuk periode tanpa pembayaran. Menghapus nol memajukan pembayaran berikutnya dan mengubah pengembalian.

Setiap baris mewakili akhir periode yang sama panjang. Pembayaran tahunan menghasilkan IRR tahunan; pembayaran bulanan menghasilkan IRR bulanan. Untuk mengubah tingkat bulanan menjadi tahunan, gunakan `(1 + r)^12 − 1`, dengan r sebagai tingkat bulanan dalam desimal. Untuk tanggal tidak teratur, gunakan fungsi XIRR pada lembar kerja.

## Rumus IRR dan contoh

IRR adalah tingkat diskonto yang membuat nilai sekarang bersih menjadi nol. Untuk investasi 1.000 yang diikuti penerimaan tahunan 300, 400, dan 528, IRR tahunan adalah **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Total penerimaan 1.228, menghasilkan laba sebelum diskonto sebesar 228. Di Excel, masukkan `-1000`, `300`, `400`, dan `528` ke sel A1 sampai A4 lalu gunakan `=IRR(A1:A4)`. Hasil negatif mungkin terjadi. Investasi 1.000 dan penerimaan hanya 900 setahun kemudian menghasilkan −10%.

## Kapan IRR tunggal?

Kalkulator ini menerima satu perubahan tanda, dari arus keluar ke arus masuk, dengan mengabaikan nol. Perubahan lebih lanjut dapat menghasilkan lebih dari satu IRR. Misalnya, arus kas `-100, 230, -132` memiliki dua tingkat, 10% dan 20%. Gunakan [Kalkulator NPV](/id/tools/npv-calculator/) untuk membandingkan proyek pada tingkat diskonto pilihan, terutama jika ukurannya berbeda.

Jika hanya memiliki nilai awal dan akhir tanpa pembayaran di antaranya, coba [Kalkulator CAGR](/id/tools/cagr-calculator/).
