## Membuka dek Anki di spreadsheet

Pilih **dek Anki (.apkg)** untuk meninjau catatannya. Unduh berkas CSV, lalu impor ke Excel, Google Sheets, atau LibreOffice Calc dengan pengodean UTF-8 dan pemisah koma. Saat mengimpor, atur format kolom menjadi teks agar angka nol di awal tetap ada dan nilai tidak otomatis diubah menjadi tanggal.

Secara bawaan, konverter mengambil teks yang dapat dibaca dari HTML. Misalnya, `<b>Paris</b>` menjadi **Paris**. Pilih **Pertahankan HTML asli** untuk menyimpan kode HTML apa adanya. Dalam kedua mode, konverter tidak membuka tautan eksternal atau mengunduh gambar.

## Mengapa jumlah baris bisa lebih sedikit daripada jumlah kartu?

Anki menyimpan informasi dalam catatan dan membuat kartu menggunakan templat. Satu catatan berisi **Paris** dan **France** bisa menghasilkan dua kartu untuk latihan dua arah. Saat diekspor, catatan itu tetap menempati satu baris.

Judul kolom CSV adalah `Field 1`, `Field 2`, dan seterusnya sesuai urutan penyimpanan data, diikuti kolom `Tags`. Dua kolom pertama biasanya berisi materi di sisi depan dan belakang kartu. Jenis catatan khusus bisa memiliki kolom yang berbeda. Baris yang lebih pendek dilengkapi dengan sel kosong. Tag dipisahkan dengan spasi. Penanda isian rumpang (Cloze) tetap ada dalam teks. Tanda petik tunggal ditambahkan di awal sel yang berpotensi dibaca sebagai rumus oleh aplikasi spreadsheet.

## Apa saja yang disertakan dalam CSV?

Konverter dapat membaca paket dek format baru dan lama. CSV tidak menyertakan berkas media, templat kartu, informasi tentang dek asal setiap kartu, atau riwayat pengulangan. Rujukan ke media seperti nama berkas audio mungkin masih ada dalam kolom catatan. Simpan dek asli sebagai cadangan.

Ukuran berkas dibatasi hingga 200 MiB, ukuran basis data setelah diekstrak hingga 32 MiB, dan jumlah catatan hingga 50.000. Satu catatan yang sangat besar atau tabel dengan banyak sekali kolom juga bisa melampaui batas. Jika perlu, ekspor dek yang lebih kecil satu per satu tanpa menyertakan media.

Gunakan [editor CSV](../csv-editor/) untuk mengganti nama kolom atau [konversikan CSV ke Anki](../csv-to-anki-converter/) untuk membuat dek baru berisi kartu dua sisi.
