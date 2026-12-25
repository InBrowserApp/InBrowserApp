## Berapa kapasitas NAS saya?

Masukkan jumlah drive aktif dan kapasitas yang tertera pada setiap drive. Misalnya, empat drive 8 TB menyediakan **32 TB** ruang mentah. RAID 5 menyisakan **24 TB** yang dapat digunakan (sekitar **21,83 TiB**) dan menoleransi kegagalan satu drive. RAID 6 dan RAID 10 sama-sama menyisakan **16 TB**, tetapi di antara keduanya hanya RAID 6 yang menjamin ketahanan terhadap kegagalan dua drive mana pun.

## Cara tingkat RAID menggunakan kapasitas

Untuk **N** drive berukuran sama dengan kapasitas **S**, efisiensi penyimpanan adalah kapasitas yang dapat digunakan dibagi total mentah **N × S**.

- **RAID 0** menyebarkan data ke seluruh drive. Seluruh **N × S** dapat digunakan, tetapi kegagalan satu drive dapat merusak array.
- **RAID 1** menyimpan data yang sama pada setiap drive. Kalkulator ini mengasumsikan satu cermin multidrive, sehingga tersedia **S** dan hingga **N − 1** drive boleh gagal. Beberapa pengontrol hanya mendukung cermin dua drive.
- **RAID 5** menggunakan paritas terdistribusi setara satu drive, menyisakan **(N − 1) × S**. **RAID 6** menggunakan paritas ganda dan menyisakan **(N − 2) × S**.
- **RAID 10** menyebarkan data di antara pasangan cermin, menyisakan **N × S ÷ 2**. Kegagalan kedua drive dalam satu pasangan dapat merusak array.

## Mengapa sistem menampilkan ruang lebih sedikit?

Produsen drive menghitung **1 TB** sebagai satu triliun byte. Satu **TiB** berisi **1.099.511.627.776 byte**. Karena itu, ruang yang sama memiliki angka lebih kecil dalam TiB. Metadata sistem berkas, partisi sistem, dan snapshot dapat mengurangi ruang yang tersedia lebih lanjut.

Periksa konfigurasi yang didukung perangkat sebelum membeli drive. Ukuran drive campuran dan array hibrida khusus vendor dapat menghasilkan nilai berbeda. RAID tidak menggantikan cadangan terpisah untuk melindungi dari penghapusan atau ransomware. Gunakan [kalkulator waktu transfer](/tools/download-time-calculator/) untuk memperkirakan waktu pencadangan melalui jaringan.
