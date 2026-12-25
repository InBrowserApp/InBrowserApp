## Berapa banyak ruang akan ada pada NAS saya?

Masukkan bilangan pemacu aktif dan kapasiti yang tertera pada setiap pemacu. Contohnya, empat pemacu 8 TB menyediakan **32 TB** ruang mentah. RAID 5 meninggalkan **24 TB** boleh guna (kira-kira **21.83 TiB**) dan menoleransi kegagalan satu pemacu. RAID 6 dan RAID 10 masing-masing meninggalkan **16 TB**, tetapi antara kedua-duanya hanya RAID 6 menjamin kelangsungan jika mana-mana dua pemacu gagal.

## Cara aras RAID menggunakan kapasiti

Bagi **N** pemacu sama saiz dengan kapasiti **S**, kecekapan storan ialah kapasiti boleh guna dibahagi dengan jumlah mentah **N × S**.

- **RAID 0** mengagihkan data merentas pemacu. Semua **N × S** boleh digunakan, tetapi kegagalan satu pemacu boleh merosakkan tatasusunan.
- **RAID 1** menyimpan data yang sama pada setiap pemacu. Kalkulator ini mengandaikan satu cermin berbilang pemacu, jadi anda mendapat **S** dan sehingga **N − 1** pemacu boleh gagal. Sesetengah pengawal hanya menyokong cermin dua pemacu.
- **RAID 5** menggunakan pariti teragih bersamaan satu pemacu, meninggalkan **(N − 1) × S**. **RAID 6** menggunakan pariti berganda, meninggalkan **(N − 2) × S**.
- **RAID 10** mengagihkan data merentas pasangan cermin, meninggalkan **N × S ÷ 2**. Kegagalan kedua-dua pemacu dalam satu pasangan boleh merosakkan tatasusunan.

## Mengapa sistem saya menunjukkan kurang ruang?

Pengeluar pemacu mengira **1 TB** sebagai satu trilion bait. Satu **TiB** mengandungi **1,099,511,627,776 bait**. Oleh itu, ruang yang sama mempunyai angka lebih kecil dalam TiB. Metadata sistem fail, partition sistem dan snapshot boleh mengurangkan lagi ruang yang tersedia.

Semak susun atur yang disokong peranti sebelum membeli pemacu. Pemacu berlainan saiz dan tatasusunan hibrid khusus vendor boleh memberikan hasil berbeza. RAID tidak menggantikan sandaran berasingan terhadap pemadaman atau ransomware. Gunakan [kalkulator masa pemindahan](/tools/download-time-calculator/) untuk menganggarkan masa sandaran rangkaian.
