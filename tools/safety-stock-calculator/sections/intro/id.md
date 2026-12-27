## Berapa banyak stok pengaman yang perlu disimpan?

Stok pengaman adalah persediaan tambahan untuk satu barang jika permintaan naik atau pengiriman terlambat. Gunakan satuan yang sama dan ukur permintaan serta waktu tunggu dengan dasar waktu yang sama, misalnya hari kalender. Sertakan hari tanpa permintaan. Penjualan saat stok habis dapat meremehkan permintaan sebenarnya.

## Metode maksimum dan rata-rata

Kurangi kebutuhan jika permintaan harian puncak berlangsung sepanjang waktu pengiriman terlama dengan permintaan yang diharapkan selama waktu tunggu.

`Stok pengaman = permintaan harian maksimum × waktu tunggu maksimum − permintaan harian rata-rata × waktu tunggu rata-rata`

Misalnya, toko menjual rata-rata 40 unit sehari, dengan puncak 60. Pengiriman rata-rata memakan 9 hari dan maksimal 12 hari. Cadangannya `60 × 12 − 40 × 9 = 360` unit. Ditambah 360 unit permintaan yang diharapkan, titik pemesanan ulang menjadi 720. Metode ini dapat melebihkan cadangan jika puncak jarang terjadi bersamaan dan tidak menjamin tingkat layanan.

## Stok pengaman berdasarkan tingkat layanan

Tingkat layanan siklus 95% menargetkan sekitar 95 dari 100 siklus pengisian tanpa kehabisan stok. Tingkat pemenuhan mengukur proporsi unit yang langsung dipasok. Kalkulator menggunakan pendekatan normal satu sisi.

`Stok pengaman = z × √(L × σD² + D² × σL²)`

`D` adalah rata-rata permintaan harian dan `L` adalah rata-rata waktu tunggu dalam hari. Gunakan [kalkulator simpangan baku](../standard-deviation-percentile-calculator/) untuk `σD` dari permintaan harian dan `σL` dari waktu pengiriman. Dengan waktu tunggu tetap 9 hari, simpangan baku permintaan harian 8, dan target 95%, cadangan sekitar `1.645 × 8 × √9`, dibulatkan ke atas menjadi 40 unit.

Model ini mengasumsikan permintaan harian saling independen dengan rata-rata stabil, serta waktu tunggu independen dari permintaan. Periksa hasil terhadap kekurangan aktual, terutama untuk barang musiman atau jarang terjual. Untuk peninjauan terus-menerus, bandingkan posisi persediaan dengan [titik pemesanan ulang](../reorder-point-calculator/). Untuk menentukan jumlah pesanan, gunakan [kalkulator EOQ](../eoq-calculator/).
