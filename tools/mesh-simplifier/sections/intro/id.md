## Kurangi jumlah segitiga pada mesh STL atau OBJ

Buka atau seret file `.stl` ASCII atau biner, atau file `.obj` dengan muka poligon. Atur **Persentase segitiga yang dipertahankan** lalu pilih **Sederhanakan mesh**. Target 20% berarti mempertahankan sekitar seperlima dari jumlah segitiga. Ini dapat memudahkan Anda membagikan hasil pemindaian yang padat, atau memuat model dengan banyak poligon di aplikasi slicer atau editor.

Alat ini menggabungkan kedua ujung beberapa tepi sambil membatasi perubahan bentuk dan mempertahankan batas permukaan terbuka. Target adalah perkiraan. Detail tipis, sudut tajam, atau tepi terbuka mungkin memerlukan lebih banyak segitiga. Bandingkan jumlah sebenarnya setelah pemrosesan untuk melihat berapa banyak segitiga yang dihapus.

## Bandingkan bentuk sebelum mengunduh

Beralih antara **Asli** dan **Disederhanakan** untuk memeriksa bentuk dari sudut pandang yang sama. Aktifkan **Rangka kawat** untuk melihat di mana jumlah segitiga dikurangi. Putar model dan periksa bagian yang penting untuk keperluan Anda, seperti lubang kecil, tepi, dan kontur komponen yang dipindai.

Simpan hasil sebagai STL atau OBJ dalam sistem koordinat file asli. File OBJ hasil ekspor hanya memuat geometri segitiga. Penetapan material, koordinat UV, dan tekstur tidak disertakan. Model diproses di perangkat Anda. Untuk memeriksa lubang atau masalah topologi lainnya, buka [Pemeriksa Volume dan Topologi Mesh](/tools/mesh-inspector/).
