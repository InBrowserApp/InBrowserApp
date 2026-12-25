## Mengubah pemisah CSV tanpa memecah isi sel

Tempel tabel atau buka file CSV, TSV, atau teks. Periksa pemisah masukan dan jumlah kolom. Jika file menggunakan koma desimal atau beberapa jenis tanda baca, pilih sendiri pemisah masukan. Deteksi otomatis bisa keliru, terutama jika data hanya terdiri dari satu baris atau satu kolom. Konverter menggunakan tab sebagai pemisah file TSV, kecuali jika ada petunjuk pemisah lain di dalam file atau Anda memilih pemisah lain.

Pilih pemisah keluaran yang sesuai dengan aplikasi tujuan. Dalam mode otomatis, konverter mengubah CSV dengan pemisah koma menjadi TSV. Jika pemisah masukan berupa tab, titik koma, atau garis vertikal, konverter menggunakan koma sebagai pemisah keluaran. Salin teks hasil konversi atau unduh filenya. Semua data diproses secara lokal di browser Anda.

## Mengubah titik koma menjadi koma pada file hasil ekspor Excel

Beberapa pengaturan wilayah menggunakan koma sebagai tanda desimal dan titik koma sebagai pemisah kolom. Misalnya, baris `001;"Lee, Sam";12,50` menjadi `001,"Lee, Sam","12,50"` dalam CSV dengan pemisah koma. Nama dan harga masing-masing tetap berada dalam satu sel. Mengganti semua koma atau titik koma secara manual bisa mengubah isi sel.

Konverter mempertahankan baris pertama, sel kosong, baris kosong, dan pergantian baris dalam sel yang diapit tanda kutip. Jika isi sel tersebut memuat tanda kutip ganda, konverter menuliskan tanda itu dua kali. Konverter juga dapat mengapit isi sel dengan tanda kutip jika ada karakter pemisah lain yang umum digunakan atau spasi di awal maupun akhir. Angka, tanggal, dan rumus tetap berupa teks selama konversi.

## Hal yang perlu diperiksa sebelum mengimpor

File unduhan menggunakan UTF-8. Petunjuk Excel di awal file seperti `sep=;` menentukan pemisah masukan dan tidak disertakan dalam hasil. Untuk masukan, gunakan file UTF-8 atau file UTF-16 dengan penanda urutan byte (BOM). Keluaran dengan pemisah tab mengikuti aturan tanda kutip CSV. Pastikan aplikasi tujuan mendukung impor nilai yang diapit tanda kutip.

Saat membuka file teks, aplikasi spreadsheet bisa menghapus angka nol di awal atau menjalankan rumus. Impor data pengenal sebagai teks dan periksa nilai dari sumber yang tidak tepercaya sebelum membukanya di spreadsheet. Gunakan [Editor CSV](/id/tools/csv-editor/) untuk mengubah isi tiap sel, [Konverter CSV / TSV ke XLSX](/id/tools/csv-to-xlsx-converter/) untuk membuat buku kerja Excel, atau [Konverter Daftar dengan Pemisah Koma](/id/tools/comma-separated-list-converter/) untuk mengolah satu daftar.
