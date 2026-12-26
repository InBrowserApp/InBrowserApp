## Bagaimanakah saya membuka penyata CAMT.053 dalam Excel?

Pilih penyata **CAMT.053 XML** daripada bank atau cuba contoh. Semak akaun, tarikh dan amaun dalam pratonton, kemudian muat turun CSV. Dalam Excel, import sebagai UTF-8 dengan pemisah koma. Tetapkan lajur akaun dan rujukan kepada **Teks** untuk mengekalkan sifar di hadapan. Jika hamparan menggunakan koma perpuluhan, pilih tetapan rantau yang membaca titik perpuluhan semasa mengimport amaun.

## Transaksi manakah yang muncul dalam CSV?

Setiap entri bank (`Ntry`) menjadi satu baris. Kredit EUR 1250.00 dipaparkan sebagai **1250.00** dan debit EUR 48.75 sebagai **-48.75**. Mata wang mempunyai lajur tersendiri. Tapis mengikut akaun, mata wang dan status entri sebelum menjumlahkan amaun. Baki awal dan akhir tidak disertakan.

Pembayaran kelompok boleh mengandungi beberapa butiran transaksi di bawah satu entri. Penukar menyimpan jumlah bank sekali sahaja dan menggabungkan nama serta butiran pembayaran yang tersedia dalam baris yang sama. Tarikh catatan merekodkan tarikh bank mencatat entri. Tarikh nilai digunakan untuk pengiraan faedah.

## Fail manakah yang boleh digunakan?

Gunakan penyata bank ISO 20022 UTF-8 tanpa pemampatan yang mengandungi mesej `BkToCstmrStmt`. Laporan CAMT.052, pemberitahuan CAMT.054 dan arahan pembayaran ialah mesej yang berbeza. CSV ialah ringkasan. Simpan XML untuk penyesuaian dan butiran khusus bank.

Untuk eksport bank lain, cuba [OFX kepada Excel](../ofx-to-excel/) atau [QIF kepada CSV](../qif-to-csv-converter/).
