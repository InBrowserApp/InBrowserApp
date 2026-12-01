## Konversi JSON Lines ke CSV

Tempel data JSON Lines (JSONL atau NDJSON) atau buka file UTF-8 dari perangkat Anda. Tulis satu objek JSON per baris. Pilih pemisah, klik **Konversi ke CSV**, lalu salin atau unduh hasilnya untuk digunakan di Excel, Google Sheets, atau alat pengolah data lain. Konversi dijalankan di browser Anda.

## Cara rekaman menjadi baris CSV

Setiap objek menghasilkan satu baris. Kunci dari semua rekaman menjadi nama kolom sesuai urutan kemunculan pertamanya, sehingga bidang yang baru muncul di baris berikutnya juga mendapat kolom sendiri. Bidang yang tidak ada dan nilai JSON `null` menghasilkan sel kosong. Baris kosong dilewati. Objek dan array bersarang disimpan sebagai JSON di dalam satu sel agar dapat dibaca kembali sebagai data terstruktur.

Misalnya, rekaman pertama berisi `id` dan `status`, sedangkan rekaman kedua berisi `id` dan `tags`. Hasilnya memiliki tiga kolom, yaitu `id`, `status`, dan `tags`. Sel `tags` pada baris pertama kosong. Pada baris kedua, sel `status` kosong dan seluruh array `["beta","mobile"]` dapat tetap tersimpan di sel `tags`.

## Buka CSV di spreadsheet

Gunakan koma untuk CSV standar, titik koma jika pengaturan impor mengharuskannya, atau tab untuk data dengan pemisah tab. Saat membuka data dari sumber yang belum tepercaya di spreadsheet, biarkan opsi untuk memperlakukan rumus sebagai teks tetap aktif. Opsi ini menambahkan tanda kutip tunggal di awal sel teks dan nama kolom yang dapat ditafsirkan sebagai rumus. Nonaktifkan opsi ini jika sistem tujuan memerlukan teks asli.
