## Merakit dan menguji rangkaian logika digital

Dengan simulator gerbang logika online ini, Anda dapat merakit rangkaian kombinasional dari sakelar masukan, gerbang logika, dan indikator keluaran. Simulator berjalan di browser dan langsung menampilkan hasil saat Anda mengubah masukan atau kabel.

1. Buka contoh atau pilih **Rangkaian kosong**. Gunakan daftar komponen untuk menambahkan sakelar masukan, indikator keluaran, atau gerbang.
2. Pilih pin keluaran di sebelah kanan suatu komponen, lalu pin masukan di sebelah kiri komponen lain. Satu keluaran dapat dihubungkan ke beberapa masukan. Jika pin masukan sudah terhubung, sumber baru akan menggantikan kabel lama.
3. Alihkan sakelar masukan antara `0` dan `1`. Nilai di papan langsung diperbarui. Untuk melepas kabel, pilih pin masukan yang terhubung, lalu pilih **Putuskan sambungan**. Gunakan **Urungkan** untuk mengembalikan susunan atau sambungan sebelumnya.

## Mencoba penjumlah setengah dan penjumlah penuh

Penjumlah setengah (half adder) menjumlahkan dua bit, `A` dan `B`. Gerbang XOR menghasilkan bit jumlah `S`, sedangkan gerbang AND menghasilkan bit simpanan (carry) `C`. Pada contoh awal, `A = 0` dan `B = 1`, sehingga `S = 1` dan `C = 0`. Atur kedua masukan ke `1` untuk melihat hasil biner `10`. Bit jumlah menjadi `0` dan bit simpanan menjadi `1`.

Penjumlah penuh (full adder) memiliki masukan ketiga, yaitu bit simpanan masuk `Cin`. Pilih **Penjumlah penuh** untuk melihat cara dua gerbang XOR, dua gerbang AND, dan satu gerbang OR menghasilkan `S` dan `Cout` dari ketiga masukan. Atur semua masukan ke `1` agar bit jumlah dan bit simpanan keluar sama-sama bernilai `1`.

## Apa arti gerbang dan sinyalnya?

- **AND** menghasilkan `1` jika kedua masukan bernilai `1`. **OR** menghasilkan `1` jika minimal satu masukan bernilai `1`.
- **XOR** menghasilkan `1` jika kedua masukan berbeda. **XNOR** menghasilkan `1` jika keduanya sama.
- **NOT** membalik nilai satu masukan. **NAND** membalik keluaran AND dan **NOR** membalik keluaran OR.

Tanda pisah (`–`) berarti nilai sinyal belum diketahui. Periksa apakah ada pin masukan yang belum terhubung pada komponen sumber sinyal. Sebagian gerbang dapat menentukan hasil dari satu masukan. Sebagai contoh, AND menghasilkan `0` jika salah satu masukannya bernilai `0`. Simulator mengevaluasi logika kombinasional dengan perambatan sinyal seketika. Loop umpan balik diblokir karena hasilnya bisa bergantung pada keadaan sebelumnya.
