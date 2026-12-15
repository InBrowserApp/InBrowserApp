## Cara menukar baris dan kolom pada file CSV atau spreadsheet

Saat Anda membuka file CSV atau TSV, baris dan kolomnya otomatis ditukar. Jika Anda menyalin sel dari Excel atau Google Sheets, tempel datanya lalu pilih **Tukar baris dan kolom**. Setelah transposisi, baris pertama menjadi kolom pertama. Daftar dalam satu kolom berubah menjadi satu baris. Urutan nilai tetap sama dan file asli tetap di perangkat Anda.

Contoh laporan penjualan ini memiliki tiga baris dan empat kolom.

```csv
Produk,Januari,Februari,Maret
Teh,18,21,16
Kopi,24,19,25
```

Setelah baris dan kolom ditukar, setiap bulan menempati satu baris. Tabel hasilnya memiliki empat baris dan tiga kolom.

```csv
Produk,Teh,Kopi
Januari,18,24
Februari,21,19
Maret,16,25
```

## Bagaimana dengan judul, tanda kutip, dan sel yang tidak terisi?

Setiap sel berpindah bersama barisnya, termasuk sel berisi judul dan nilai yang berulang. Pemisah dan pergantian baris di dalam tanda kutip tetap menjadi bagian dari isi sel. Jika tanda kutip ganda ditulis dua kali (`""`) di dalam teks yang diapit tanda kutip, sel hanya menampilkannya sekali. Alat ini menambahkan sel kosong di sebelah kanan baris yang lebih pendek hingga lebarnya sama dengan baris terpanjang. Batasnya 1.000.000 sel untuk seluruh tabel, termasuk sel kosong tambahan.

Jika jumlah kolom di pratinjau keliru, pilih sendiri pemisahnya. Anda bisa memilih koma, tab, titik koma, atau garis vertikal. Pilih **Tab** untuk rentang sel yang disalin dari spreadsheet. File UTF-8 dapat langsung dibuka. File UTF-16 harus memiliki penanda urutan byte (BOM). Untuk memfilter baris atau mengubah urutan kolom tertentu terlebih dahulu, buka [Editor CSV](/id/tools/csv-editor/).

## Menyalin tabel atau mengunduh file

Pilih **Salin tabel** untuk menyalin data dengan tab sebagai pemisah antarsel agar bisa ditempel ke spreadsheet. Pada salinan ini, alat menambahkan apostrof (`'`) di depan ID seperti `00123` serta nilai yang diawali `=`, `+`, `-`, atau `@` agar aplikasi spreadsheet membacanya sebagai teks.

Unduh file CSV atau TSV untuk mempertahankan nilai asli setiap sel, termasuk angka nol di awal. Saat membuka file, aplikasi spreadsheet bisa membaca beberapa nilai sebagai tanggal, angka, atau rumus. Jika sumber data tidak tepercaya, impor datanya sebagai teks. Untuk membuat buku kerja Excel, buka file unduhan di [Konverter CSV / TSV ke XLSX](/id/tools/csv-to-xlsx-converter/).
