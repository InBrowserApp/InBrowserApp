## Temukan formula di buku kerja Excel

Pilih file XLSX atau XLSM untuk mencantumkan formula sel, termasuk di lembar tersembunyi. Batasi daftar ke satu lembar atau cari teks seperti `SUM(`, `#REF!`, atau alamat sel. Pencarian mencocokkan bagian formula atau alamat dan tidak melacak dependensi.

Misalnya, jika anggaran menampilkan `1500` di `B4`, Anda dapat memeriksa apakah sel itu berisi `=SUM(B2:B3)`. Total yang diketik manual tidak muncul dalam daftar. Gunakan [Penampil Spreadsheet](../xlsx-viewer/) untuk memeriksa sel di sekitarnya atau [Bandingkan Buku Kerja Excel](../compare-excel-workbooks/) untuk melihat perubahan antarversi.

## Salin formula atau ekspor hasil

Salin satu formula dengan `=` di awalnya. Menempelkannya ke spreadsheet dapat menjalankan formula, jadi periksa dahulu. CSV menyertakan semua hasil, termasuk yang berada di bawah daftar yang terlihat. Tanda apostrof ditambahkan di awal teks formula agar dapat diperiksa sebagai teks.

## Membaca hasil tersimpan

Buku kerja tetap di browser. Alat tidak menjalankan makro atau menghitung ulang formula. Hasil tersimpan dapat hilang atau usang. Untuk memperbaruinya, hitung ulang dan simpan buku kerja di Excel.

Formula menggunakan nama fungsi dan pemisah dari file, yang dapat berbeda dari pengaturan Excel Anda. Formula bersama direkonstruksi, jadi periksa teks dalam tanda kutip seperti `"Q1"` yang menyerupai alamat sel. Formula array mungkin hanya muncul di sel awal. Daftar tidak mencakup nama terdefinisi dan aturan pemformatan bersyarat.
