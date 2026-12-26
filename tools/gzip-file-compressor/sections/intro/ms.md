## Cara memampatkan fail kepada .gz

Pilih fail atau lepaskannya ke dalam kotak bergaris putus-putus. Pemampatan bermula secara automatik. Bandingkan saiz dan muat turun hasilnya. Contohnya, `access.log` menjadi `access.log.gz`. Fail asal tidak diubah.

Gzip ialah pemampatan tanpa kehilangan data. Penyahmampatan memulihkan setiap bait, termasuk penamat baris dan pengekodan teks asal. Nama muat turun mengekalkan sambungan asal, tetapi alat ini tidak membenamkan nama fail sumber dalam pengepala gzip. Untuk membuka fail `.gz`, gunakan [Pemapar Arkib](/ms/tools/archive-viewer/) atau jalankan `gunzip access.log.gz` dalam terminal.

## Bilakah gzip menjimatkan ruang?

Log, eksport CSV, JSON dan aset web sering mengandungi teks berulang. Gzip menggunakan DEFLATE untuk mengekod urutan berulang dengan cekap. Jika CSV 10 MB dimampatkan menjadi 2 MB, anda menjimatkan 8 MB, atau 80%. Fail yang sangat kecil boleh menjadi lebih besar kerana gzip menambah pengepala dan pengaki. Imej JPEG, video dan arkib ZIP sudah dimampatkan dan selalunya hanya mengecil sedikit.

Fail diproses secara setempat. Pelayar memerlukan ruang untuk hasil pemampatan, jadi fail yang sangat besar mungkin melebihi sumber yang tersedia pada peranti anda.

## Gzip, ZIP atau TAR.GZ?

Gunakan gzip apabila perkhidmatan meminta satu fail `.gz`. Untuk berkongsi beberapa fail bersama nama dan foldernya, gunakan [Pencipta ZIP](/ms/tools/zip-creator/). Untuk fail `.tar.gz`, mula-mula kumpulkan fail dalam arkib TAR, kemudian mampatkan fail `.tar` itu di sini. Menamakan semula fail ZIP kepada `.gz` tidak menukarkan formatnya.
