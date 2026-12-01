## Cara membuka GeoTIFF

Pilih berkas .tif atau .tiff, atau seret dan lepas berkas ke penampil. Jika belum memiliki berkas, pilih **Coba contoh** untuk melihat raster elevasi kecil yang dibuat sebagai contoh. Pratinjau dan detail raster diproses di perangkat Anda. Berkas tidak diunggah.

## Lihat raster atau satu kanal

Gunakan menu **Tampilan** untuk beralih antara gambar berwarna, jika tersedia, dan kanal tertentu. Saat menampilkan satu kanal, penampil merentangkan nilainya di sepanjang skala abu-abu agar detail lebih terlihat. Dalam pratinjau satu kanal, piksel yang nilainya sama dengan nilai NoData dalam berkas akan terlihat transparan. Untuk raster besar, penampil mengambil sampel untuk membuat pratinjau. Perbesar pratinjau untuk memeriksa detail, lalu pilih **Tampilkan seluruh raster** untuk kembali melihat gambar utuh.

## Ekspor GeoTIFF ke PNG

Pilih gambar berwarna atau kanal yang ingin dibagikan, lalu pilih **Unduh PNG**. Hasil ekspor berisi seluruh pratinjau yang dirender meskipun tampilan diperbesar, serta mempertahankan area transparan. Dimensi di samping unduhan adalah ukuran PNG. Raster besar disampel menjadi pratinjau dengan sisi terpanjang hingga 1.400 piksel. PNG berisi piksel yang ditampilkan. Nilai raster sumber, sistem referensi koordinat, dan informasi georeferensi tetap berada dalam GeoTIFF.

## Baca metadata GeoTIFF

GeoTIFF menyimpan raster beserta informasi tentang lokasi pikselnya di permukaan bumi. Periksa dimensi piksel dan jumlah kanal untuk mengidentifikasi set data. Sistem referensi koordinat (CRS) dan batas cakupan dibaca dari metadata yang tertanam di berkas. Batas cakupan menggunakan sistem koordinat asli, dengan satuan derajat atau satuan proyeksi seperti meter. TIFF biasa tetap bisa dibuka sebagai gambar. Jika metadata spasial tidak ada, informasi terkait ditandai **Tidak tersedia**.
