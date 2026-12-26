## Cara mengompres file menjadi .gz

Pilih file atau seret ke dalam kotak bergaris putus-putus. Kompresi dimulai secara otomatis. Bandingkan ukurannya lalu unduh hasilnya. Contohnya, `access.log` menjadi `access.log.gz`. File asli tidak berubah.

Gzip adalah kompresi tanpa kehilangan data. Dekompresi mengembalikan setiap byte, termasuk karakter akhir baris dan pengodean teks asli. Nama unduhan mempertahankan ekstensi asli, tetapi alat ini tidak menyematkan nama file sumber dalam header gzip. Untuk membuka file `.gz`, gunakan [Penampil Arsip](/id/tools/archive-viewer/) atau jalankan `gunzip access.log.gz` di terminal.

## Kapan gzip menghemat ruang?

Log, hasil ekspor CSV, JSON, dan aset web sering berisi teks berulang. Gzip menggunakan DEFLATE untuk mengodekan urutan yang berulang secara efisien. Jika CSV 10 MB menjadi 2 MB setelah dikompres, Anda menghemat 8 MB atau 80%. File yang sangat kecil bisa membesar karena gzip menambahkan header dan trailer. Gambar JPEG, video, dan arsip ZIP sudah dikompres sehingga sering kali ukurannya hanya sedikit berkurang.

File diproses secara lokal. Browser memerlukan ruang untuk hasil kompresi, sehingga file yang sangat besar dapat melampaui sumber daya perangkat yang tersedia.

## Gzip, ZIP, atau TAR.GZ?

Gunakan gzip saat layanan meminta satu file `.gz`. Untuk berbagi beberapa file beserta nama dan foldernya, gunakan [Pembuat ZIP](/id/tools/zip-creator/). Untuk membuat file `.tar.gz`, pertama gabungkan file dalam arsip TAR, lalu kompres file `.tar` tersebut di sini. Mengganti nama file ZIP menjadi `.gz` tidak mengubah formatnya.
