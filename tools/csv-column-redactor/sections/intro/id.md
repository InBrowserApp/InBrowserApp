## Cara menyunting kolom CSV

Buka berkas UTF-8 atau tempel sel dari spreadsheet. Baris pertama harus berisi nama kolom yang unik. Pastikan pemisah menghasilkan kolom yang diharapkan sebelum memilih bagian yang akan disembunyikan. Pemrosesan berlangsung di tab browser ini.

- **Pertahankan** menyimpan kolom dan nilainya.
- **Hapus** menghapus seluruh kolom beserta judulnya.
- **Samarkan** mengganti setiap nilai yang tidak kosong dengan `***`. Bidang kosong tetap kosong.
- **Ganti dengan ID** memberi ID berurutan untuk setiap nilai berbeda yang tidak kosong dalam tiap kolom. Pencocokan bersifat persis, termasuk huruf besar dan kecil serta spasi.

## Bagikan contoh tanpa nama pelanggan

Misalkan kolom pertama berisi `Mina`, `Leo`, dan `Mina` untuk tiga pesanan. Ganti kolom itu dengan ID untuk mendapatkan `ID-1-1`, `ID-1-2`, dan `ID-1-1`. Hapus kolom email dan pertahankan jumlah pesanan. Penerima dapat mengelompokkan pesanan pertama dan ketiga tanpa melihat nama pelanggan.

ID diberikan secara terpisah untuk setiap kolom menurut urutan kemunculan pertama. ID dapat berubah jika urutan baris diubah. Jangan gunakan ID untuk mencocokkan pelanggan di antara hasil ekspor yang berbeda.

## Periksa hasil sebelum membagikan

Mengganti pengenal adalah pseudonimisasi, bukan anonimisasi. Tanggal atau lokasi yang tidak biasa, teks bebas, dan pola berulang masih dapat mengungkap identitas. Alat ini tidak mendeteksi data pribadi secara otomatis. Periksa judul, setiap kolom yang dipertahankan, dan seluruh berkas hasil ekspor. Gunakan [alat penyamaran teks](../text-redactor/) untuk frasa sensitif dalam catatan.

Salin hasil sebagai teks yang dipisahkan tab untuk spreadsheet atau unduh berkas CSV UTF-8. Tanda petik tunggal ditambahkan di depan rumus potensial saat ekspor. Baris sumber yang sepenuhnya kosong dilewati. Gunakan [editor CSV](../csv-editor/) untuk memperbaiki sel satu per satu.
