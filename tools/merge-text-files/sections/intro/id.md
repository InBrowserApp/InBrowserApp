## Cara menggabungkan file teks berurutan

Pilih dua atau lebih file atau letakkan bersama. Tambahkan file bila perlu, lalu pindahkan masing-masing ke atas atau bawah. Urutkan berdasarkan nama agar `part2.txt` berada sebelum `part10.txt`. Periksa pratinjau dan unduh satu file UTF-8. File asli tetap tidak berubah.

## Pemisah mana yang digunakan?

- **Baris baru** memulai file berikutnya pada baris baru. Jika teks sebelumnya sudah berakhir dengan pergantian baris, tidak ada tambahan. Cocok untuk log harian atau daftar.
- **Baris kosong** menyisakan setidaknya satu baris kosong antarbab. Gunakan untuk catatan atau bab Markdown.
- **Tanpa pemisah** menyambung teks langsung. Misalnya file berisi `sun` dan `rise` menjadi `sunrise`.

Aktifkan judul nama file untuk mengenali sumber setiap bagian. Pergantian baris yang ada dipertahankan. Pergantian baru menggunakan LF. Dengan judul aktif, setiap judul dimulai pada baris sendiri meskipun tanpa pemisah.

## Pengodean teks dan batas file

Tambahkan hingga 100 file dengan total 20 MiB. Gunakan UTF-8 atau UTF-16 dengan tanda urutan byte (BOM). Penggabung menghapus BOM awal dari setiap file dan menulis UTF-8 tanpa BOM. Untuk pengodean lama, gunakan [konverter pengodean teks](/id/tools/text-encoding-converter/) dahulu.

Alat ini menggabungkan teks biasa. Untuk mempertahankan satu header saat menambahkan tabel, gunakan [Gabungkan File CSV](/id/tools/merge-csv-files/). Untuk memulihkan bagian biner bernomor, gunakan [pemecah dan penggabung file](/id/tools/file-splitter-joiner/).
