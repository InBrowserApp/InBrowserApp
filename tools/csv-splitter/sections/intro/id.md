## Cara memisahkan file CSV berdasarkan jumlah baris

Gunakan alat pemisah CSV ini jika sistem impor membatasi jumlah baris per file. Pilih atau letakkan file CSV, masukkan batas pada **Jumlah baris data per file**, lalu pilih **Pisahkan CSV**. Unduh dan ekstrak ZIP sebelum mengimpor file CSV sesuai nomor urutnya.

## Contoh dengan 2.500 baris data

Tetapkan batas 1.000 untuk memisahkan `orders.csv` menjadi `orders-part-1.csv`, `orders-part-2.csv`, dan `orders-part-3.csv`. Masing-masing berisi 1.000, 1.000, dan 500 baris data. Setiap bagian memuat header asli agar bisa diimpor secara terpisah. Jika sistem impor menghitung header sebagai satu baris, kurangi batasnya satu baris sebelum memisahkan file.

## Header, sel berisi beberapa baris, dan format file

Rekaman pertama dijadikan header. Baris kosong dan baris baru di dalam bidang yang diapit tanda kutip diproses sesuai format CSV. Alamat pengiriman atau catatan beberapa baris dalam satu sel yang diapit tanda kutip tetap berada dalam satu baris data. Nilai seperti `00123` tetap sama seperti teks aslinya, meski aplikasi spreadsheet kemudian menampilkannya sebagai angka.

Alat ini mempertahankan pemisah dan pengodean asli untuk file UTF-8 dan file UTF-16 yang memiliki penanda urutan byte (BOM). CSV dan ZIP diproses di browser Anda. Gunakan [Editor CSV](../csv-editor/) untuk memeriksa judul kolom atau isi file sebelum memisahkannya. Gunakan [Gabungkan File CSV Berdasarkan Kolom](../join-csv-files/) untuk menggabungkan tabel berdasarkan nilai kolom yang cocok.
