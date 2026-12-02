## Bina dan uji litar logik digital

Dengan simulator get logik dalam talian ini, anda boleh membina litar logik gabungan menggunakan suis masukan, get logik dan penunjuk keluaran. Simulator berjalan dalam pelayar anda dan terus memaparkan hasil apabila anda mengubah masukan atau sambungan.

1. Buka contoh atau pilih **Litar kosong**. Gunakan senarai komponen untuk menambah suis masukan, penunjuk keluaran atau get.
2. Pilih pin keluaran di sebelah kanan satu komponen, kemudian pilih pin masukan di sebelah kiri komponen lain. Satu keluaran boleh membekalkan isyarat kepada beberapa masukan. Menyambungkan sumber baharu ke pin yang sudah disambung akan menggantikan wayar lama.
3. Tukar suis masukan antara `0` dan `1`. Nilai pada papan dikemas kini serta-merta. Untuk menanggalkan wayar, pilih pin masukan yang disambung dan tekan **Putuskan sambungan**. Gunakan **Buat asal** untuk memulihkan susun atur atau sambungan sebelumnya.

## Cuba penambah separuh dan penambah penuh

Penambah separuh menjumlahkan dua bit, `A` dan `B`. Get XOR memberikan bit hasil tambah `S` dan get AND memberikan bit bawa `C`. Contoh asal bermula dengan `A = 0` dan `B = 1`, jadi `S = 1` dan `C = 0`. Tetapkan kedua-dua masukan kepada `1` untuk melihat hasil perduaan `10`, dengan bit hasil tambah `0` dan bit bawa `1`.

Penambah penuh mempunyai masukan ketiga, iaitu bit bawa masuk `Cin`. Pilih **Penambah penuh** untuk melihat cara dua get XOR, dua get AND dan satu get OR menghasilkan `S` dan `Cout` daripada tiga masukan. Tetapkan ketiga-tiga masukan kepada `1` supaya bit hasil tambah dan bit bawa keluar masing-masing bernilai `1`.

## Apakah maksud get dan isyarat?

- **AND** memberikan `1` apabila kedua-dua masukan bernilai `1`. **OR** memberikan `1` apabila sekurang-kurangnya satu masukan bernilai `1`.
- **XOR** memberikan `1` apabila kedua-dua masukan berbeza. **XNOR** memberikan `1` apabila kedua-duanya sama.
- **NOT** menyongsangkan nilai satu masukan. **NAND** menyongsangkan keluaran AND, manakala **NOR** menyongsangkan keluaran OR.

Tanda sengkang (`–`) bermaksud nilai isyarat tidak diketahui. Semak sama ada komponen yang membekalkan isyarat mempunyai pin masukan yang belum disambungkan. Sesetengah get boleh menentukan hasil daripada satu masukan. Contohnya, AND memberikan `0` jika salah satu masukannya bernilai `0`. Simulator menilai logik gabungan dengan perambatan isyarat serta-merta. Gelung suap balik disekat kerana hasilnya boleh bergantung pada keadaan sebelumnya.
