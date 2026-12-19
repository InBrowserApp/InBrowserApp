## Cara menghapus baris duplikat dari CSV

Tempel rentang spreadsheet atau buka file UTF-8. Periksa pemisah pada pratinjau, terutama jika data mengandung koma desimal. Ubah deteksi otomatis jika kolom terlihat salah. Matikan **Baris pertama adalah header** jika rekaman pertama berisi data. Baris kosong dilewati, tetapi pergantian baris dalam tanda kutip tetap menjadi bagian bidangnya.

**Seluruh baris** membandingkan setiap bidang. Untuk mencari pesanan atau kontak berulang, pilih **Kolom terpilih** dan pilih ID pesanan atau alamat email. Pilih beberapa kolom untuk kunci gabungan, seperti ID pesanan dan kode barang. Jika ada bidang terpilih yang kosong, baris disimpan terpisah agar rekaman yang tidak terkait tidak digabungkan.

## Rekaman mana yang dipertahankan?

Misalkan barisnya `A7,Tea,2`, `B8,Coffee,1`, dan `A7,Tea,5`. Ketiganya berbeda sebagai baris utuh. Pencocokan pada kolom pertama dan mempertahankan kemunculan terakhir menyisakan `B8,Coffee,1` diikuti `A7,Tea,5`. Tampilan yang dihapus berisi `A7,Tea,2`. Terakhir berarti terakhir dalam input, jadi periksa urutan sebelum memakainya untuk pembaruan.

Pencocokan bersifat tepat. Huruf besar kecil, spasi, dan nol di depan berpengaruh. `007` dan `7` tetap berbeda. Gunakan [editor CSV](/id/tools/csv-editor/) untuk memperbaiki entri yang tidak konsisten sebelum membandingkan.

## Tinjau dan ekspor

Beralih antara baris yang dipertahankan dan dihapus untuk melihat sepuluh baris pertama masing-masing. Salin atau unduh mengekspor semua baris kelompok aktif sesuai urutan sumber, dengan pemisah yang sama dan header opsional. Tanda kutip dapat berubah. Teks mirip rumus dipertahankan, jadi impor file yang tidak dikenal sebagai teks ke spreadsheet.

Pemrosesan tetap di browser ini. Batasnya 256 KiB teks UTF-8, 100 kolom, dan 50.000 sel termasuk header. Untuk membersihkan beberapa ekspor bersama, [gabungkan file CSV](/id/tools/merge-csv-files/) terlebih dahulu.
