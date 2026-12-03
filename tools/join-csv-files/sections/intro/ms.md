## Cara menggabungkan dua fail CSV mengikut lajur

Buka kedua-dua fail CSV dan pilih lajur padanan dalam setiap fail. Tajuk lajur boleh berbeza, misalnya `SKU` dalam senarai harga dan `Product code` dalam fail inventori. Letakkan tajuk lajur pada baris pertama yang mengandungi data bagi kedua-dua fail. Pilih **Gabungkan fail** untuk menggabungkan rekod.

Padanan mengikut nilai sebenar dalam lajur yang dipilih. Sebagai contoh, `0012` dan `12` dianggap sebagai kunci yang berbeza. Baris dengan kunci kosong kekal tanpa padanan. Cuba contoh harga dan stok untuk melihat produk yang mempunyai rekod stok sepadan, produk tanpa rekod stok dan stok bagi produk yang tiada dalam senarai harga.

## Lihat padanan dan kenal pasti baris tanpa padanan

Paparan **Sepadan** menunjukkan baris yang berjaya digabungkan. **Fail pertama sahaja** dan **Fail kedua sahaja** menunjukkan rekod yang tiada padanan dalam fail satu lagi. **Semua baris** merangkumi kedua-duanya. Fail yang dimuat turun mengandungi setiap baris dalam paparan semasa, walaupun pratonton hanya menunjukkan beberapa baris pertama.

Laporan menggabungkan lajur padanan menjadi satu lajur kunci dan menambah status padanan. Lajur lain daripada kedua-dua fail dikekalkan dan tajuk yang berulang diberi nama berbeza. Jika kunci muncul lebih daripada sekali, setiap pasangan yang sepadan menghasilkan satu baris. Contohnya, satu baris harga dan dua baris stok untuk SKU yang sama menghasilkan dua baris gabungan.

## Gunakan CSV dalam hamparan

Fail yang dimuat turun ialah CSV berkod UTF-8 dan boleh diimport ke dalam Excel, Google Sheets atau LibreOffice. Import lajur pengecam sebagai teks jika angka sifar di hadapan perlu dikekalkan. Kedua-dua fail sumber diproses dalam pelayar anda.
