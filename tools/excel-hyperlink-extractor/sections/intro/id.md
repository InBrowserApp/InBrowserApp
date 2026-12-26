## Cara mengekstrak hyperlink dari Excel

Pilih file `.xlsx` atau `.xlsm` tidak terenkripsi hingga 32 MiB. Pilih lembar kerja atau cari berdasarkan tujuan, alamat sel, atau teks tautan. Salin satu tujuan, salin semua hasil satu per baris, atau unduh CSV berisi lembar kerja, sel, tujuan, dan teks. Tautan berulang mempertahankan lokasi aslinya.

Misalnya, katalog produk menampilkan **Manual** di sel B7 sedangkan tujuan sebenarnya adalah `https://example.org/manual.pdf`. Mengekspor teks terlihat saja akan kehilangan alamat itu. Tautan internal seperti `#Prices!A1` menunjuk ke sel dalam buku kerja yang sama.

## Tautan apa yang disertakan?

Alat membaca tautan sel yang disisipkan dan formula langsung seperti `=HYPERLINK("https://example.org","Guide")` dengan tujuan dalam tanda kutip. Rentang tertaut muncul sekali dengan teks sel pertama. Nilai tersimpan dapat berbeda dari pemformatan yang terlihat di Excel. Jalur relatif tetap relatif.

Formula yang membangun tujuan dari sel lain tidak dievaluasi. Periksa di [ekstraktor formula Excel](../excel-formula-extractor/). Tautan pada gambar dan bentuk tidak disertakan. Untuk alamat teks biasa, tempel sel ke [ekstraktor URL](../url-extractor/).

Pemrosesan tetap di browser ini. Tinjau tujuan sebelum digunakan. Agar teks tidak dibaca sebagai rumus, ekspor CSV dapat menambahkan apostrof di awal kolom atau setelah pemisah, bahkan di dalam alamat tujuan. Untuk mendapatkan alamat asli, salin langsung dari hasil pencarian.
