## Cara mengekstrak data dari faktur OFD

Pilih atau seret faktur pajak pertambahan nilai (PPN) Tiongkok berformat `.ofd` ke sini. Browser membaca data terstruktur di dalam berkas dan menampilkan detail faktur. Pilih **Salin detail** untuk menempelkan label dan nilai yang ditampilkan ke aplikasi lain. Pilih **Unduh JSON** untuk menyimpan berkas bagi skrip atau sistem lain. Faktur tetap berada di perangkat Anda.

## Data faktur apa saja yang tersedia?

Hasil dapat mencakup nomor faktur, kode faktur, tanggal penerbitan, nama dan nomor identifikasi pajak pembeli serta penjual, jumlah sebelum pajak, jumlah pajak, dan total termasuk pajak. Alat menampilkan data yang tersedia di faktur. JSON menyimpan nilai sebagai teks sehingga angka nol di awal nomor faktur dan digit desimal pada jumlah tetap utuh.

## Faktur OFD mana yang dapat digunakan?

Gunakan faktur PPN asli dari Tiongkok dengan XML faktur yang disematkan di dalam berkas OFD atau tag terstruktur yang menunjuk ke teks faktur. Ekstraksi ini tidak dapat membaca berkas yang hanya berisi gambar atau dokumen OFD yang tidak memuat data tersebut. Beberapa faktur digital penuh dikirimkan sebagai berkas XML terpisah. Alat ini membuka berkas OFD dan mengekstrak data bagian atas faktur. Verifikasi tanda tangan elektronik dan pembacaan rincian per item berada di luar cakupan ekstraksi.

Gunakan [Penampil OFD](../ofd-viewer/) untuk membaca faktur sebagaimana tampil di halaman, atau [konversi OFD ke PDF](../ofd-to-pdf-converter/) untuk membagikan salinan dengan tata letak tetap.
